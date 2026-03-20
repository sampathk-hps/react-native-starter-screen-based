import { useState } from 'react';
import {
  StyleSheet,
  Image,
  ImageStyle,
  ImageSourcePropType,
  ImageResizeMode,
} from 'react-native';
import { SvgUri } from 'react-native-svg';

interface ImageStyleWithDimensions extends ImageStyle {
  height?: any;
  width?: any;
}

interface CustomImageProps {
  imageUrl?: string;
  imageStyle?: ImageStyleWithDimensions;
  resizeMode?: ImageResizeMode;
}

const CustomImage = ({
  imageUrl,
  imageStyle = { height: '100%', width: '100%' },
  resizeMode = 'stretch',
}: CustomImageProps) => {
  // Check if the URL is an SVG by its file extension
  const isSvg = imageUrl?.toLowerCase().endsWith('.svg');

  const [imageSource, setImageSource] = useState<
    ImageSourcePropType | undefined
  >(imageUrl?.length === 0 ? undefined : { uri: imageUrl });
  const [isSvgError, setIsSvgError] = useState(false);

  const errorImageElement = (
    <Image
      style={imageStyle}
      source={require('../../../assets/images/ImagePlaceholder.png')}
      resizeMode={resizeMode}
    />
  );

  return (
    <>
      {isSvg ? (
        <>
          {isSvgError ? (
            errorImageElement
          ) : (
            // <Svg style={imageStyle}>
            <SvgUri
              uri={imageUrl ?? null}
              width={imageStyle.width}
              height={imageStyle.height}
              onError={() => {
                setIsSvgError(true);
              }}
            />
            // </Svg>
          )}
        </>
      ) : imageSource ? (
        <Image
          style={imageStyle}
          source={imageSource}
          resizeMode={resizeMode}
          onError={() => setImageSource(undefined)}
        />
      ) : (
        errorImageElement
      )}
    </>
  );
};

const styles = StyleSheet.create({});

export default CustomImage;
