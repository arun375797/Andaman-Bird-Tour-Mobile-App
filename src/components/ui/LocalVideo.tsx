import { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

interface LocalVideoProps {
  source: number;
  style?: StyleProp<ViewStyle>;
  loop?: boolean;
  muted?: boolean;
  autoPlay?: boolean;
  contentFit?: 'contain' | 'cover' | 'fill';
  accessibilityLabel?: string;
}

export function LocalVideo({
  source,
  style,
  loop = true,
  muted = true,
  autoPlay = true,
  contentFit = 'cover',
  accessibilityLabel,
}: LocalVideoProps) {
  const player = useVideoPlayer(source, (instance) => {
    instance.loop = loop;
    instance.muted = muted;
  });

  useEffect(() => {
    if (autoPlay) {
      player.play();
    }
  }, [autoPlay, player]);

  return (
    <VideoView
      player={player}
      style={style}
      contentFit={contentFit}
      nativeControls
      accessibilityLabel={accessibilityLabel}
    />
  );
}
