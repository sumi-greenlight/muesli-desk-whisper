import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, Square, Play, Pause } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const RecordingInterface = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Set up audio analysis for visual feedback
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      
      mediaRecorderRef.current = new MediaRecorder(stream);
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          // Handle the recorded audio data here
          console.log("Audio data available:", event.data);
        }
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setDuration(0);

      // Start duration timer
      intervalRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

      // Start audio level monitoring
      updateAudioLevel();

      toast({
        title: "Recording started",
        description: "Your audio is being recorded",
      });
    } catch (error) {
      toast({
        title: "Recording failed",
        description: "Could not access microphone",
        variant: "destructive",
      });
    }
  };

  const updateAudioLevel = () => {
    if (analyserRef.current) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      setAudioLevel(average / 255);
      
      if (isRecording && !isPaused) {
        requestAnimationFrame(updateAudioLevel);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      setIsPaused(false);
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      if (audioContextRef.current) {
        audioContextRef.current.close();
      }

      toast({
        title: "Recording stopped",
        description: `Recorded ${formatDuration(duration)}`,
      });
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        setIsPaused(false);
        updateAudioLevel();
      } else {
        mediaRecorderRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Recording Status Card */}
      <Card className="p-8 text-center glass shadow-soft">
        <div className="space-y-6">
          {/* Visual Audio Level Indicator */}
          <div className="flex justify-center">
            <div 
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                isRecording 
                  ? isPaused 
                    ? 'bg-warning/20 border-4 border-warning' 
                    : 'bg-destructive/20 border-4 border-destructive recording-pulse'
                  : 'bg-primary/20 border-4 border-primary'
              }`}
              style={{
                transform: isRecording && !isPaused ? `scale(${1 + audioLevel * 0.3})` : 'scale(1)'
              }}
            >
              <Mic className="w-12 h-12 text-current" />
            </div>
          </div>

          {/* Status Text */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">
              {isRecording 
                ? isPaused 
                  ? "Recording Paused" 
                  : "Recording..." 
                : "Ready to Record"
              }
            </h2>
            <p className="text-muted-foreground text-lg">
              {isRecording ? formatDuration(duration) : "Click the microphone to start"}
            </p>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            {!isRecording ? (
              <Button 
                onClick={startRecording}
                size="lg"
                className="bg-gradient-primary hover:shadow-primary transition-all duration-300"
              >
                <Mic className="w-5 h-5 mr-2" />
                Start Recording
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button
                  onClick={pauseRecording}
                  variant="outline"
                  size="lg"
                  className="border-2"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      Resume
                    </>
                  ) : (
                    <>
                      <Pause className="w-5 h-5 mr-2" />
                      Pause
                    </>
                  )}
                </Button>
                <Button
                  onClick={stopRecording}
                  variant="destructive"
                  size="lg"
                  className="shadow-soft"
                >
                  <Square className="w-5 h-5 mr-2" />
                  Stop
                </Button>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Instructions Card */}
      <Card className="p-6 bg-gradient-subtle border-accent/20">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-accent">Quick Tips</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Ensure you're in a quiet environment for best results</li>
            <li>• Speak clearly and at a normal pace</li>
            <li>• The AI will automatically transcribe and summarize your recording</li>
            <li>• You can pause and resume recording as needed</li>
          </ul>
        </div>
      </Card>
    </div>
  );
};