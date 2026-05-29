import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { simulationApi } from '../api/simulationApi';
import {
  parseCommaSeparatedList,
  parseSimulationInstructionHints,
  type SimulationRecipientSuggestion,
} from './instructions';
import type { SimulationMailTheme } from './routeState';
import type {
  ScenarioDetailResponseDto,
  SimulationRequestDto,
  SimulationResponseDto,
} from '../types/simulation.types';
import { getCurrentIsoTimestamp, getElapsedSeconds, nowMs } from '@/shared/lib/time';

interface UseMailSimulationOptions {
  scenarioId?: string;
  onSubmitted: (result: SimulationResponseDto) => void;
}

export type MailSimulationSubmittedResult = SimulationResponseDto;

export function useMailSimulation({ scenarioId, onSubmitted }: UseMailSimulationOptions) {
  const [scenario, setScenario] = useState<ScenarioDetailResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<SimulationMailTheme>('default');
  const [to, setTo] = useState<string[]>([]);
  const [cc, setCc] = useState<string[]>([]);
  const [bcc, setBcc] = useState<string[]>([]);
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [attachmentFiles, setAttachmentFiles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime] = useState(nowMs());
  const [suggestions, setSuggestions] = useState<SimulationRecipientSuggestion[]>([]);
  const [attachmentSuggestions, setAttachmentSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const fetchScenario = async () => {
      if (!scenarioId) {
        setError('시나리오 ID가 없습니다.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const data = await simulationApi.getScenarioDetail(scenarioId);
        setScenario(data);

        if (data.recipientEmail) {
          setTo([data.recipientEmail]);
        }
        if (data.ccEmail) {
          setCc(parseCommaSeparatedList(data.ccEmail));
        }
        if (data.bccEmail) {
          setBcc(parseCommaSeparatedList(data.bccEmail));
        }

        const instructionHints = parseSimulationInstructionHints(data.instruction);
        setSuggestions(instructionHints.recipientSuggestions);
        setAttachmentSuggestions(instructionHints.attachmentSuggestions);
      } catch {
        setError('시나리오를 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchScenario();
  }, [scenarioId]);

  const handleSubmit = useCallback(async () => {
    if (!scenario || !scenarioId) return;

    if (to.length === 0) {
      toast.error('받는 사람을 입력해주세요.');
      return;
    }
    if (!subject.trim()) {
      toast.error('제목을 입력해주세요.');
      return;
    }
    if (!content.trim() || content.trim().length < 10) {
      toast.error('본문 내용은 최소 10자 이상이어야 합니다.');
      return;
    }

    try {
      setIsSubmitting(true);

      const requestData: SimulationRequestDto = {
        scenarioId,
        userSubject: subject,
        userRecipients: to,
        userCc: cc,
        userBcc: bcc,
        inputContent: content,
        studiedAt: getCurrentIsoTimestamp(),
        studyDuration: getElapsedSeconds(startTime, { rounding: 'floor' }),
        attachmentTitle: attachmentFiles.join(','),
      };

      onSubmitted(await simulationApi.submitSimulation(requestData));
    } catch {
      toast.error('시뮬레이션 제출에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  }, [
    attachmentFiles,
    bcc,
    cc,
    content,
    onSubmitted,
    scenario,
    scenarioId,
    startTime,
    subject,
    to,
  ]);

  return {
    scenario,
    isLoading,
    error,
    theme,
    setTheme,
    to,
    setTo,
    cc,
    setCc,
    bcc,
    setBcc,
    subject,
    setSubject,
    content,
    setContent,
    attachmentFiles,
    setAttachmentFiles,
    suggestions,
    attachmentSuggestions,
    isSubmitting,
    handleSubmit,
  };
}
