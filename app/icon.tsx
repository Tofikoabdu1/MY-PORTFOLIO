import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000000',
          borderRadius: '7px',
          border: '1px solid #222222',
        }}
      >
        <div
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '4px',
            background: 'linear-gradient(135deg, #06B6D4 0%, #14B8A6 100%)',
          }}
        />
      </div>
    ),
    { ...size }
  );
}
