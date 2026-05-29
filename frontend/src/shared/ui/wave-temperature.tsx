import Wave from 'react-wavify';
import { clamp } from '@/shared/lib/number';

interface WaveTemperatureProps {
    temperature: number;
    className?: string;
}

interface WaveColors {
    wave1: string;
    wave2: string;
}

const TEMPERATURE_COLOR_RANGES: Array<{ max: number; colors: WaveColors }> = [
    {
        max: 33,
        colors: {
            wave1: 'rgba(147, 197, 253, 0.5)',
            wave2: 'rgba(96, 165, 250, 0.6)',
        },
    },
    {
        max: 66,
        colors: {
            wave1: 'rgba(165, 180, 252, 0.5)',
            wave2: 'rgba(129, 140, 248, 0.6)',
        },
    },
    {
        max: 99,
        colors: {
            wave1: 'rgba(45, 212, 191, 0.5)',
            wave2: 'rgba(20, 184, 166, 0.6)',
        },
    },
];

const WAVE_STYLE = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
} as const;

const WAVE_LAYERS = [
    { key: 'wave1', height: 20, amplitude: 15, speed: 0.15, points: 4 },
    { key: 'wave2', height: 15, amplitude: 12, speed: 0.2, points: 3 },
] as const;

const getTemperatureColors = (temperature: number) => {
    return TEMPERATURE_COLOR_RANGES.find((range) => temperature <= range.max)?.colors
        ?? TEMPERATURE_COLOR_RANGES[TEMPERATURE_COLOR_RANGES.length - 1].colors;
};

const getWaterHeight = (temperature: number) => {
    const temperatureStep = Math.floor(temperature / 5) * 5;
    return clamp((temperatureStep / 95) * 80 + 5, 5, 85);
};

export function WaveTemperature({
    temperature,
    className = '',
}: WaveTemperatureProps) {
    const colors = getTemperatureColors(temperature);
    const waterHeight = getWaterHeight(temperature);

    return (
        <div
            className={className}
            style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                borderRadius: '10px',
                pointerEvents: 'none',
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: `${waterHeight}%`,
                    transition: 'height 1s ease-out',
                }}
            >
                {WAVE_LAYERS.map((layer) => (
                    <Wave
                        key={layer.key}
                        fill={colors[layer.key]}
                        paused={false}
                        style={WAVE_STYLE}
                        options={{
                            height: layer.height,
                            amplitude: layer.amplitude,
                            speed: layer.speed,
                            points: layer.points,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
