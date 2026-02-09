import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Send, User, Shield, Monitor } from 'lucide-react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { toast } from 'sonner';
import api, { getAccessToken } from '@/shared/api/axiosInstance';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { useScreenShareStore } from '@/features/chat/model/useScreenShareStore';

interface ChatMessage {
    type: 'ENTER' | 'TALK' | 'SCREEN_SHARE_REQUEST' | 'SCREEN_SHARE_ACCEPT' | 'SCREEN_SHARE_DECLINE' | 'OFFER' | 'ANSWER' | 'ICE';
    roomId: string; // This will be the User's UUID
    sender: string;
    message: string;
    createdAt?: string;
    sdp?: string;       // WebRTC
    candidate?: any;    // WebRTC ICE
}

interface UserInfo {
    userId: string;
    name: string;
}

const STUN_SERVERS = {
    iceServers: [
        { urls: 'stun:stun.l.google.com:19302' }, // Public Google STUN server
    ],
};

export const AdminChatRoom = () => {
    const { roomId } = useParams<{ roomId: string }>();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const stompClient = useRef<Client | null>(null);
    const [connected, setConnected] = useState(false);

    // Use Auth Store for admin user info
    const adminUser = useAuthStore((state) => state.userInfo);

    // Store for Global Screen Share
    const startConnection = useScreenShareStore((state) => state.startConnection);
    const closeConnection = useScreenShareStore((state) => state.closeConnection);
    const isGlobalScreenSharing = useScreenShareStore((state) => state.isScreenSharing);
    const remoteStream = useScreenShareStore((state) => state.remoteStream);
    const getPeerConnection = useScreenShareStore((state) => state.getPeerConnection);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Refs for ICE buffering
    const remoteDescSetRef = useRef(false);
    const iceCandidateQueue = useRef<RTCIceCandidate[]>([]);
    const pendingOfferRef = useRef<string | null>(null); // Buffer for early OFFER

    // Auto-scroll logic
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);



    // Removed createPeerConnection function as it's now handled by context

    // Effect to attach stream to local video element when IN the chat room
    useEffect(() => {
        if (isGlobalScreenSharing && videoRef.current && remoteStream) {
            console.log("Attaching global stream to AdminChatRoom video");
            videoRef.current.srcObject = remoteStream;
        }
    }, [isGlobalScreenSharing, remoteStream]);


    // 3. Fetch History & Connect WebSocket
    useEffect(() => {
        if (!roomId || !adminUser) return;

        // Fetch History
        const fetchHistory = async () => {
            try {
                const token = getAccessToken();
                const response = await api.get(`/chat/history/${roomId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setMessages(response.data);
            } catch (error) {
                console.error("Failed to fetch chat history", error);
            }
        };
        fetchHistory();

        // Connect WebSocket
        const socketUrl = import.meta.env.DEV
            ? 'http://localhost:8080/api/ws-stomp'
            : '/api/ws-stomp';

        const client = new Client({
            webSocketFactory: () => new SockJS(socketUrl),
            connectHeaders: {
                Authorization: `Bearer ${getAccessToken()}`
            },
            onConnect: () => {
                console.log('Connected');
                setConnected(true);

                // Subscribe to the specific User's Room
                client.subscribe(`/sub/chat/room/${roomId}`, async (message) => {
                    const received: ChatMessage = JSON.parse(message.body);

                    // Handle WebRTC Signaling
                    if (received.type === 'SCREEN_SHARE_ACCEPT') {
                        toast.info("사용자가 화면 공유를 수락했습니다. 연결 중...");

                        // Start connections via Context
                        console.log("Starting connection...");
                        const pc = await startConnection(roomId, (type: string, payload: any) => {
                            if (stompClient.current && stompClient.current.connected) {
                                stompClient.current.publish({
                                    destination: '/pub/message',
                                    body: JSON.stringify({
                                        type: type,
                                        roomId: payload.roomId,
                                        sender: '시스템 관리자',
                                        candidate: payload.candidate
                                    })
                                });
                            } else {
                                console.warn("Cannot send ICE candidate: Stomp client disconnected");
                            }
                        });
                        console.log("Connection started, PC created:", !!pc);

                        remoteDescSetRef.current = false;
                        iceCandidateQueue.current = [];

                        // 3. Check for buffered OFFER (Race Condition Fix)
                        if (pendingOfferRef.current) {
                            console.log("Processing buffered OFFER with new PC");
                            if (pc) {
                                await pc.setRemoteDescription(new RTCSessionDescription({ type: 'offer', sdp: pendingOfferRef.current }));
                                remoteDescSetRef.current = true;
                                pendingOfferRef.current = null; // Clear buffer

                                // Process queued ICE candidates
                                while (iceCandidateQueue.current.length > 0) {
                                  const candidate = iceCandidateQueue.current.shift();
                                  if (candidate) await pc.addIceCandidate(candidate);
                                }

                                const answer = await pc.createAnswer();
                                await pc.setLocalDescription(answer);

                                stompClient.current?.publish({
                                    destination: '/pub/message',
                                    body: JSON.stringify({
                                        type: 'ANSWER',
                                        roomId: roomId,
                                        sender: '시스템 관리자',
                                        sdp: answer.sdp
                                    })
                                });
                                console.log("Sent ANSWER for buffered OFFER");
                            }
                        }

                    } else if (received.type === 'OFFER' && received.sdp) {
                        try {
                            const pc = getPeerConnection();
                            if (pc) {
                                await pc.setRemoteDescription(new RTCSessionDescription({ type: 'offer', sdp: received.sdp }));
                                remoteDescSetRef.current = true;

                                // Process queued ICE candidates ...
                                while (iceCandidateQueue.current.length > 0) {
                                    const candidate = iceCandidateQueue.current.shift();
                                    if(candidate) await pc.addIceCandidate(candidate);
                                }

                                const answer = await pc.createAnswer();
                                await pc.setLocalDescription(answer);

                                stompClient.current?.publish({
                                    destination: '/pub/message',
                                    body: JSON.stringify({
                                        type: 'ANSWER',
                                        roomId: roomId,
                                        sender: '시스템 관리자',
                                        sdp: answer.sdp
                                    })
                                });
                            } else {
                                console.warn("Buffering OFFER (PC not ready)");
                                pendingOfferRef.current = received.sdp;
                            }
                        } catch (e) {
                            console.error("Error handling OFFER:", e);
                        }
                    } else if (received.type === 'ICE' && received.candidate) {
                        try {
                            const pc = getPeerConnection();
                            if (pc) {
                                const candidate = new RTCIceCandidate(received.candidate);
                                if (pc.remoteDescription) {
                                    await pc.addIceCandidate(candidate);
                                } else {
                                    console.log("Queueing ICE candidate (remote desc not set yet)");
                                    iceCandidateQueue.current.push(candidate);
                                }
                            } else {
                                console.warn("Received ICE candidate but peerConnection not initialized in context.");
                            }
                        } catch (e) {
                            console.error("Error adding ICE candidate:", e);
                        }
                    } else if (received.type === 'SCREEN_SHARE_DECLINE') {
                        toast.error("사용자가 화면 공유를 거절했습니다.");
                        closeConnection(); // Use context's closeConnection
                    } else {
                        // Normal Chat Message
                        setMessages((prev) => [...prev, received]);
                    }
                });
            },
            onDisconnect: () => {
                console.log('Disconnected');
                setConnected(false);
                // DO NOT close peerConnection here! That defeats the purpose of persistent.
                // The context manages the peer connection lifecycle.
            },
        });

        client.activate();
        stompClient.current = client;

        return () => {
            if (client) client.deactivate();
            // Clean up screen share connection when leaving the room
            closeConnection();
        };
    }, [roomId, adminUser]);

    const activeHandleSendMessage = () => {
        if (!inputValue.trim() || !stompClient.current || !connected || !adminUser || !roomId) return;

        const chatMessage: ChatMessage = {
            type: 'TALK',
            roomId: roomId, // Send to the User's Room ID
            sender: "시스템 관리자", // Or adminUser.name
            message: inputValue
        };

        stompClient.current.publish({
            destination: '/pub/message',
            body: JSON.stringify(chatMessage)
        });

        setInputValue('');
    };

    const requestScreenShare = () => {
        console.log("Request Screen Share Clicked");
        console.log("Connection Status:", {
            client: !!stompClient.current,
            connected,
            roomId
        });

        if (!stompClient.current || !connected || !roomId) {
            console.error("Cannot send request: Disconnected or missing RoomID");
            return;
        }

        // P2P 연결 준비 (Answerer도 미리 준비할 수 있으나, 보통 Offer 수신 시 생성해도 됨. 여기선 수락 시 생성)
        const chatMessage = {
            type: 'SCREEN_SHARE_REQUEST',
            roomId: roomId,
            sender: "시스템 관리자",
            message: "화면 공유를 요청했습니다."
        };

        console.log("Sending Request Message:", chatMessage);

        try {
            stompClient.current.publish({
                destination: '/pub/message',
                body: JSON.stringify(chatMessage)
            });
            console.log("Publish command sent");
        } catch (e) {
            console.error("Failed to publish message:", e);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            activeHandleSendMessage();
        }
    };

    if (!adminUser) return <div>Loading...</div>;

    return (
        <div className="flex-1 h-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex flex-col overflow-hidden transition-colors duration-300 relative">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-white dark:bg-gray-800 z-10">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        사용자 문의 응대 {connected ? <span className="text-xs text-green-500">(연결됨)</span> : <span className="text-xs text-red-500">(연결 끊김)</span>}
                        <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    </h3>
                </div>
                <div>
                    <button
                        onClick={requestScreenShare}
                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors shadow-sm"
                    >
                        <Monitor className="w-4 h-4" /> 화면 공유 요청
                    </button>
                </div>
            </div>

            {/* Screen Share View Area */}
            {isGlobalScreenSharing && (
                <div className="w-full bg-black p-4 flex justify-center relative group">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="max-w-full max-h-[400px] rounded-lg border border-gray-700 shadow-2xl"
                    />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={closeConnection}
                            className="bg-red-500 text-white px-3 py-1 rounded text-xs"
                        >
                            종료
                        </button>
                    </div>
                </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 dark:bg-gray-900/20 scroll-smooth">
                {messages.map((message, index) => {
                    const isSystemMessage = ['SCREEN_SHARE_REQUEST', 'SCREEN_SHARE_ACCEPT', 'SCREEN_SHARE_DECLINE', 'SCREEN_SHARE_END'].includes(message.type);
                    if (['OFFER', 'ANSWER', 'ICE'].includes(message.type)) return null; // Hide Signaling messages

                    if (isSystemMessage) {
                        return (
                            <div key={index} className="flex justify-center my-4">
                                <span className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400 rounded-full border border-gray-200 dark:border-gray-700">
                                    {message.message || (
                                        message.type === 'SCREEN_SHARE_REQUEST' ? '화면 공유를 요청했습니다.' :
                                            message.type === 'SCREEN_SHARE_ACCEPT' ? '화면 공유를 수락했습니다.' :
                                                message.type === 'SCREEN_SHARE_DECLINE' ? '화면 공유를 거절했습니다.' : '화면 공유가 종료되었습니다.'
                                    )}
                                </span>
                            </div>
                        );
                    }

                    // Check if the sender is "시스템 관리자" or the actual admin name to decide alignment
                    const isAdmin = message.sender === "시스템 관리자" || message.sender === adminUser.name;
                    return (
                        <div key={index} className={`flex gap-4 max-w-3xl ${isAdmin ? 'ml-auto flex-row-reverse' : ''}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${!isAdmin
                                ? 'bg-gray-200 dark:bg-gray-700 text-gray-600'
                                : 'bg-indigo-100 dark:bg-indigo-900 text-blue-600'
                                }`}>
                                {!isAdmin ? <User className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
                            </div>
                            <div className={`flex flex-col gap-1 ${isAdmin ? 'items-end' : ''}`}>
                                <span className={`text-sm text-gray-500 dark:text-gray-400 font-medium ${isAdmin ? 'mr-1' : 'ml-1'}`}>
                                    {message.sender}
                                </span>
                                <div className={`p-4 rounded-2xl shadow-sm text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-600 ${!isAdmin
                                    ? 'bg-white dark:bg-gray-700 rounded-tl-none'
                                    : 'bg-blue-500 text-white dark:bg-blue-600 border-none rounded-tr-none'
                                    }`}>
                                    <p className="whitespace-pre-wrap">{message.message}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                <div className="relative flex items-end gap-2 bg-gray-100 dark:bg-gray-800 rounded-2xl p-2 border border-transparent focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                    <textarea
                        className="w-full bg-transparent border-none text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-0 resize-none py-3 max-h-32"
                        placeholder="답변 내용을 입력하세요..."
                        rows={1}
                        style={{ minHeight: '48px' }}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                    ></textarea>
                    <div className="flex gap-1 self-end mb-1">
                        <button
                            className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-md transition-colors flex items-center justify-center w-10 h-10"
                            onClick={activeHandleSendMessage}
                            disabled={!connected}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
    // ... (end of component)
};
export default AdminChatRoom;
