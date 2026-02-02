import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

type CameraProps = {
  width: number;
  height: number;
};


const Camera = forwardRef<HTMLVideoElement, CameraProps>((props, ref) => {
  const { width, height } = props;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  useImperativeHandle(ref, () => videoRef.current!);
  useEffect(() => {
    const setupVideoInput = async () => {
      try {
        if (videoRef.current) {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: {
              width: { ideal: width },
              height: { ideal: height },
            },
            audio: false,
          });
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current!.play();
          };
        }
      } catch (error) {
        const message = (error as Error).message || 'Unknown error';
        setErrorMsg(message);
        console.error('video error', message);
      }
    };
    setupVideoInput();
  }, [width, height]);

  return (
    <div>
      <video ref={videoRef} width={width} height={height} style={{ display: errorMsg ? 'none' : 'block' }}></video>
      {errorMsg && (
        <div style={{ color: 'red', marginTop: 8 }}>
          Camera error: {errorMsg}<br />
          Please allow camera access in your browser settings and ensure no other app is using the camera.
        </div>
      )}
    </div>
  );
});

export default Camera;
