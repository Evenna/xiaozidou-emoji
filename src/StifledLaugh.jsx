import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
};

const loopValue = (frame, input, output) => {
  return interpolate(frame % 150, input, output, clamp);
};

export const StifledLaugh = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame,
    fps,
    config: {
      damping: 16,
      stiffness: 120,
      mass: 0.55,
    },
  });

  const giggle = loopValue(
    frame,
    [0, 26, 32, 38, 44, 72, 82, 92, 112, 150],
    [0, 0, 1, -0.75, 0.35, 0, 0.65, -0.35, 0, 0],
  );
  const holdBreath = loopValue(frame, [0, 18, 58, 86, 112, 150], [0, 0.8, 1, 0.42, 0, 0]);
  const sideEye = loopValue(frame, [0, 22, 34, 66, 78, 104, 120, 150], [0, 0, -7, -7, 5, 5, 0, 0]);
  const pupilY = loopValue(frame, [0, 26, 38, 76, 88, 150], [0, 0, 4, 4, -2, 0]);
  const blink = loopValue(frame, [0, 112, 116, 119, 124, 150], [1, 1, 0.72, 1.06, 1, 1]);
  const mouthTense = loopValue(frame, [0, 24, 44, 76, 88, 118, 150], [0, 0.35, 0.9, 0.45, 0.85, 0.2, 0]);
  const mouthPulse = loopValue(frame, [0, 7, 15, 22, 30], [0, 1, -0.7, 0.45, 0]);

  const bodyTransform = [
    `translate(${giggle * 2.4}px, ${-intro * 4 + holdBreath * -3 + Math.abs(giggle) * 1.2}px)`,
    `rotate(${giggle * 0.55}deg)`,
    `scale(${0.94 + intro * 0.06 + holdBreath * 0.008}, ${0.94 + intro * 0.06 - holdBreath * 0.006})`,
  ].join(" ");

  const mouthTransform = [
    `translate(${giggle * -1.1 + mouthPulse * -1.2}px, ${mouthTense * -3 + mouthPulse * -4}px)`,
    `scale(${1 - mouthTense * 0.04 + Math.abs(mouthPulse) * 0.08}, ${1 + mouthTense * 0.12 - mouthPulse * 0.1})`,
  ].join(" ");

  const crumbs = [
    { x: 186, y: 289, size: 3.8, driftX: -16, driftY: -6, delay: 0, color: "#ff7534" },
    { x: 198, y: 298, size: 1.8, driftX: -10, driftY: 2, delay: 13, color: "#ffffff" },
    { x: 236, y: 286, size: 1.4, driftX: 3, driftY: -12, delay: 21, color: "#ff7534" },
    { x: 286, y: 289, size: 3.4, driftX: 16, driftY: 5, delay: 18, color: "#ff7534" },
    { x: 274, y: 300, size: 2.1, driftX: 10, driftY: -1, delay: 30, color: "#ffffff" },
  ].map((crumb) => {
    const progress = ((frame + crumb.delay) % 36) / 36;
    const opacity = progress < 0.12 ? progress / 0.12 : Math.max(0, 1 - (progress - 0.72) / 0.28);

    return {
      ...crumb,
      opacity,
      x: crumb.x + crumb.driftX * progress + Math.sin(progress * Math.PI * 2) * 1.2,
      y: crumb.y + crumb.driftY * progress + Math.sin(progress * Math.PI) * -3 + progress * 8,
      rotate: progress * 210,
      scale: 0.7 + Math.sin(progress * Math.PI) * 0.35,
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <svg viewBox="0 0 466 410" width="466" height="410" aria-label="小紫豆嚼嚼嚼动画">
        <defs>
          <filter id="soften" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.45" />
          </filter>
        </defs>

        <g
          style={{
            transform: bodyTransform,
            transformBox: "fill-box",
            transformOrigin: "50% 50%",
          }}
        >
          <g
            style={{
              transform: `scale(1, ${blink})`,
              transformBox: "fill-box",
              transformOrigin: "50% 37%",
            }}
          >
            <ellipse cx="153" cy="153" rx="89" ry="92" fill="#ffffff" filter="url(#soften)" />
            <ellipse cx="315" cy="153" rx="95" ry="92" fill="#ffffff" filter="url(#soften)" />
          </g>

          <g
            style={{
              transform: `translate(${sideEye}px, ${pupilY}px)`,
              transformBox: "fill-box",
              transformOrigin: "50% 37%",
            }}
          >
            <circle cx="156" cy="153" r="27" fill="#0b0b0b" filter="url(#soften)" />
            <circle cx="322" cy="153" r="27" fill="#0b0b0b" filter="url(#soften)" />
          </g>

          <g
            fill="none"
            stroke="#ff7534"
            strokeWidth={8.5 + mouthTense * 1 + Math.abs(mouthPulse) * 0.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#soften)"
            style={{
              transform: mouthTransform,
              transformBox: "fill-box",
              transformOrigin: "50% 50%",
            }}
          >
            <path d="M201 275C219 286 219 316 201 327" />
            <path d="M215 296H285" />
            <path d="M268 275C250 286 250 316 268 327" />
          </g>

          <g>
            {crumbs.map((crumb, index) => {
              const transform = `translate(${crumb.x}px, ${crumb.y}px) rotate(${crumb.rotate}deg) scale(${crumb.scale})`;

              return (
                <circle
                  key={index}
                  cx={0}
                  cy={0}
                  r={crumb.size}
                  fill={crumb.color}
                  opacity={crumb.opacity}
                  style={{
                    transform,
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                />
              );
            })}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
