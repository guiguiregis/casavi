import React from 'react';
import Script from 'next/script';

const TestPage: React.FC = () => {
    return (
        <div>
            <h1>360° Viewer Embed</h1>
            <p>Here is the embedded Kuula collection:</p>
            <iframe width="100%" height="640" frameBorder="0" allow="xr-spatial-tracking; gyroscope; accelerometer" allowFullScreen scrolling="no" src="https://kuula.co/share/collection/7ZTnS?logo=1&info=0&fs=1&vr=1&initload=0&autorotate=-0.3&thumbs=3"></iframe>
        </div>
    );
};

export default TestPage;