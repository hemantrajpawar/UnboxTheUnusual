import { forwardRef } from 'react';
export const Image = forwardRef(function Image({ src, originWidth, originHeight, fittingType, focalPointX, focalPointY, quality, onError, ...props }, ref) {
  return <img ref={ref} src={src || '/images/image-unavailable.svg'} width={originWidth} height={originHeight} {...props} onError={event => {
    if (!event.currentTarget.src.endsWith('/images/image-unavailable.svg')) event.currentTarget.src = '/images/image-unavailable.svg';
    onError?.(event);
  }}/>;
});
