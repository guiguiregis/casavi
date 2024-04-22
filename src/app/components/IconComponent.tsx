import React from 'react';
import Image from 'next/image';

const IconComponent = ({ src, alt, width, height }: { src: string, alt: string, width: number, height: number }) => (
    <Image src={src} alt={alt} width={width} height={height} />
);

export default IconComponent;
