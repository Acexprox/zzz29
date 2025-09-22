import React, { useState } from 'react';
import styled from 'styled-components';
import { Shield, Zap, Star, Award } from 'lucide-react';

const Card = () => {
  const [downloadBtnPressed, setDownloadBtnPressed] = useState(false);

  // وظيفة للتعامل مع الضغط على زر المزيد
  const handleDownloadClick = (e) => {
    setDownloadBtnPressed(true);
    
    // إرجاع الزر لوضعه الأصلي بعد 5 ثواني
    setTimeout(() => {
      setDownloadBtnPressed(false);
    }, 5000);
  };

  return (
    <StyledWrapper>
      <div className="card">
        {/* زر المزيد */}
        <div className="download-btn-container">
          <button
            aria-label="المزيد"
            className={`download-btn ${downloadBtnPressed ? 'download-btn-pressed' : ''}`}
            onClick={handleDownloadClick}
          >
            المزيد
          </button>
        </div>
        
        <div className="blue-line"></div>
        <div className="features-icons">
          <div className="feature-item">
            <div className="icon shield">
              <Shield size={20} strokeWidth={1.5} />
            </div>
            <span>أمان</span>
          </div>
          <div className="feature-item">
            <div className="icon lightning">
              <Zap size={20} strokeWidth={1.5} />
            </div>
            <span>سرعة</span>
          </div>
          <div className="feature-item">
            <div className="icon chart">
              <Star size={20} strokeWidth={1.5} />
            </div>
            <span>ثقة</span>
          </div>
          <div className="feature-item">
            <div className="icon medal">
              <Award size={20} strokeWidth={1.5} />
            </div>
            <span>جودة</span>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 370px;
    height: 470px;
    min-width: 370px;
    max-width: 370px;
    min-height: 470px;
    max-height: 470px;
    background: #ffffff !important;
    background-color: #ffffff !important;
    border-radius: 1rem;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all ease-in-out 0.3s;
    margin: 0 auto;
    flex-shrink: 0;
    flex-grow: 0;
    position: relative;
  }

  .card:hover {
    background: #ffffff !important;
    background-color: #ffffff !important;
    box-shadow: rgba(0, 0, 0, 0.09) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px,
      rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px,
      rgba(0, 0, 0, 0.09) 0px 32px 16px;
  }

  /* زر المزيد */
  .download-btn-container {
    position: absolute;
    bottom: 80px;
    left: 20px;
    height: 40px;
    width: 40px;
    padding: 0;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
  }

  .download-btn {
    position: relative;
    background: linear-gradient(#ffffff 30%, #ffffff 30%, #d6d6d6);
    width: 40px;
    height: 40px;
    border-radius: 40px;
    border: 2px solid #ffffff;
    transition: 0.3s;
    box-shadow: 0 4.8px 4.8px rgb(18 18 18 / 35%);
    font-size: 10px;
    font-weight: 700;
    font-family: 'Tajawal', Arial, sans-serif;
    color: grey;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
  }

  .download-btn::before {
    content: "";
    width: 125%;
    height: 125%;
    background: rgb(224, 224, 224);
    box-shadow: 0 3.2px 3.2px inset #808080;
    position: absolute;
    left: -12%;
    top: -12%;
    z-index: -1;
    border-radius: inherit;
    transition: 0.3s;
  }

  .download-btn::before {
    content: "";
    width: 125%;
    height: 125%;
    background: rgb(224, 224, 224);
    box-shadow: 0 3.2px 3.2px inset #808080;
    position: absolute;
    left: -12%;
    top: -12%;
    z-index: -1;
    border-radius: inherit;
    transition: 0.3s;
  }

  .download-btn:focus {
    outline: none;
    box-shadow: 0 8px 4.8px rgb(18 18 18 / 35%);
    background: linear-gradient(0deg, #ffffff 30%, #ffffff 30%, #d6d6d6);
    color: #00ff88;
  }

  .download-btn:focus svg {
    color: #00ff88;
    filter: drop-shadow(0 0 4px #00ff88) drop-shadow(0 0 8px rgba(0, 255, 136, 0.6));
    animation: iconNeonPulse 1.5s ease-in-out infinite alternate;
  }

  .download-btn:focus::before {
    box-shadow: 
      0 0 0 2px #00ff88 inset,
      0 0 8px #00ff88 inset,
      0 0 12px rgba(0, 255, 136, 0.4) inset;
    animation: neonInsetPulse 1.5s ease-in-out infinite alternate;
  }

  .download-btn:active {
    color: #00ff44;
  }

  .download-btn:active svg {
    color: #00ff44;
    filter: drop-shadow(0 0 6px #00ff44) drop-shadow(0 0 12px rgba(0, 255, 68, 0.8));
    animation: iconNeonFlash 0.3s ease-out;
  }

  .download-btn:active::before {
    box-shadow: 
      0 0 0 2px #00ff44 inset,
      0 0 12px #00ff44 inset,
      0 0 20px rgba(0, 255, 68, 0.8) inset;
    animation: neonInsetFlash 0.3s ease-out;
  }

  /* حالة الزر المضغوط لمدة 5 ثواني */
  .download-btn-pressed {
    color: #00ff44 !important;
    background: linear-gradient(#ffffff 30%, #ffffff 30%, #d6d6d6);
  }

  .download-btn-pressed::before {
    box-shadow: 
      0 0 0 2px #00ff44 inset,
      0 0 12px #00ff44 inset,
      0 0 20px rgba(0, 255, 68, 0.8) inset !important;
    animation: neonInsetPersistent 2s ease-in-out infinite alternate;
  }

  .download-btn-pressed svg {
    color: #00ff44 !important;
    filter: drop-shadow(0 0 6px #00ff44) drop-shadow(0 0 12px rgba(0, 255, 68, 0.8)) !important;
    animation: iconNeonPersistent 2s ease-in-out infinite alternate;
  }

  /* Animations للزر */
  @keyframes neonInsetPersistent {
    0% {
      box-shadow: 
        0 0 0 2px #00ff44 inset,
        0 0 12px #00ff44 inset,
        0 0 20px rgba(0, 255, 68, 0.8) inset;
    }
    100% {
      box-shadow: 
        0 0 0 2px #00ff66 inset,
        0 0 16px #00ff66 inset,
        0 0 24px rgba(0, 255, 102, 0.9) inset;
    }
  }

  @keyframes iconNeonPersistent {
    0% {
      filter: drop-shadow(0 0 6px #00ff44) drop-shadow(0 0 12px rgba(0, 255, 68, 0.8));
    }
    100% {
      filter: drop-shadow(0 0 8px #00ff66) drop-shadow(0 0 16px rgba(0, 255, 102, 0.9));
    }
  }

  @keyframes neonInsetPulse {
    0% {
      box-shadow: 
        0 0 0 2px #00ff88 inset,
        0 0 8px #00ff88 inset,
        0 0 12px rgba(0, 255, 136, 0.4) inset;
    }
    100% {
      box-shadow: 
        0 0 0 2px #00ffaa inset,
        0 0 10px #00ffaa inset,
        0 0 16px rgba(0, 255, 170, 0.6) inset;
    }
  }

  @keyframes iconNeonPulse {
    0% {
      filter: drop-shadow(0 0 4px #00ff88) drop-shadow(0 0 8px rgba(0, 255, 136, 0.6));
    }
    100% {
      filter: drop-shadow(0 0 6px #00ffaa) drop-shadow(0 0 12px rgba(0, 255, 170, 0.8));
    }
  }

  @keyframes neonInsetFlash {
    0% {
      box-shadow: 
        0 0 0 2px #00ff88 inset,
        0 0 8px #00ff88 inset,
        0 0 12px rgba(0, 255, 136, 0.4) inset;
    }
    50% {
      box-shadow: 
        0 0 0 2px #00ff44 inset,
        0 0 12px #00ff44 inset,
        0 0 20px rgba(0, 255, 68, 0.8) inset;
    }
    100% {
      box-shadow: 
        0 0 0 2px #00ff44 inset,
        0 0 12px #00ff44 inset,
        0 0 20px rgba(0, 255, 68, 0.8) inset;
    }
  }

  @keyframes iconNeonFlash {
    0% {
      filter: drop-shadow(0 0 4px #00ff88) drop-shadow(0 0 8px rgba(0, 255, 136, 0.6));
    }
    50% {
      filter: drop-shadow(0 0 8px #00ff44) drop-shadow(0 0 16px rgba(0, 255, 68, 1));
    }
    100% {
      filter: drop-shadow(0 0 6px #00ff44) drop-shadow(0 0 12px rgba(0, 255, 68, 0.8));
    }
  }

  .blue-line {
    position: absolute;
    bottom: 55px;
    left: 20px;
    right: 20px;
    height: 2px;
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 10px;
    overflow: visible;
  }

  .blue-line::after {
    content: '';
    position: absolute;
    top: -1px;
    left: 0;
    height: 4px;
    width: 0%;
    background: linear-gradient(90deg, #00d4ff, #0099cc, #ffffff, #00d4ff);
    background-size: 300% 100%;
    border-radius: 10px;
    animation: progressLoad 15s linear forwards, laserPulse 5s ease-in-out infinite, electricFlow 12s linear infinite;
    box-shadow: 
      0 0 1px #00d4ff,
      0 0 2px #00d4ff,
      inset 0 0 5px rgba(255, 255, 255, 0.8);
    filter: brightness(1.2);
  }

  .blue-line::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 0;
    right: 0;
    bottom: -1px;
    background: 
      radial-gradient(ellipse 3px 0.5px at 25% 50%, rgba(0, 212, 255, 0.3), transparent),
      radial-gradient(ellipse 2px 0.5px at 45% 50%, rgba(255, 255, 255, 0.4), transparent),
      radial-gradient(ellipse 3px 0.5px at 65% 50%, rgba(0, 212, 255, 0.2), transparent),
      radial-gradient(ellipse 2px 0.5px at 85% 50%, rgba(255, 255, 255, 0.3), transparent);
    border-radius: 10px;
    animation: sparkDischarge 10s ease-in-out infinite, electricSparks 8s linear infinite;
    opacity: 0.6;
  }

  .features-icons {
    position: absolute;
    bottom: 2px;
    left: 20px;
    right: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    direction: rtl;
  }

  .feature-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0px;
    flex: 1;
    opacity: 0;
    transform: scale(0);
  }

  .feature-item:nth-child(1) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 12s;
  }

  .feature-item:nth-child(2) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 9s;
  }

  .feature-item:nth-child(3) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 6s;
  }

  .feature-item:nth-child(4) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 3s;
  }

  .feature-item .icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    cursor: pointer;
  }

  .feature-item .icon:hover {
    filter: brightness(1.2) drop-shadow(0 0 12px currentColor);
    transform: scale(1.05);
  }

  .feature-item:nth-child(1) .icon {
    color: #10b981; /* أخضر للأمان */
  }

  .feature-item:nth-child(1) .icon:hover::before {
    background: #10b981;
  }

  .feature-item:nth-child(1) .icon:hover {
    color: #059669;
  }

  .feature-item:nth-child(2) .icon {
    color: #f59e0b; /* برتقالي للسرعة */
  }

  .feature-item:nth-child(2) .icon:hover::before {
    background: #f59e0b;
  }

  .feature-item:nth-child(2) .icon:hover {
    color: #d97706;
  }

  .feature-item:nth-child(3) .icon {
    color: #3b82f6; /* أزرق للثقة */
  }

  .feature-item:nth-child(3) .icon:hover::before {
    background: #3b82f6;
  }

  .feature-item:nth-child(3) .icon:hover {
    color: #2563eb;
  }

  .feature-item:nth-child(4) .icon {
    color: #ef4444; /* أحمر للجودة */
  }

  .feature-item:nth-child(4) .icon:hover::before {
    background: #ef4444;
  }

  .feature-item:nth-child(4) .icon:hover {
    color: #dc2626;
  }

  .feature-item span {
    font-size: 12px;
    font-weight: 700;
    color: #374151;
    text-align: center;
    white-space: nowrap;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  @keyframes progressLoad {
    0% {
      width: 0%;
    }
    100% {
      width: 100%;
    }
  }

  @keyframes laserPulse {
    0%, 100% {
      box-shadow: 
        0 0 1px #00d4ff,
        0 0 2px #00d4ff,
        inset 0 0 5px rgba(255, 255, 255, 0.8);
      filter: brightness(1.2);
    }
    50% {
      box-shadow: 
        0 0 1.5px #00d4ff,
        0 0 3px #00d4ff,
        inset 0 0 10px rgba(255, 255, 255, 1);
      filter: brightness(1.8);
    }
  }

  @keyframes electricFlow {
    0% {
      background-position: 0% 50%;
    }
    100% {
      background-position: 300% 50%;
    }
  }

  @keyframes sparkDischarge {
    0%, 70%, 100% {
      opacity: 0.7;
      transform: scale(1);
    }
    15%, 25%, 35% {
      opacity: 1;
      transform: scale(1.2);
    }
  }

  @keyframes electricSparks {
    0% {
      background-position: 0% 0%;
    }
    25% {
      background-position: 100% 25%;
    }
    50% {
      background-position: 0% 50%;
    }
    75% {
      background-position: 100% 75%;
    }
    100% {
      background-position: 0% 100%;
    }
  }

  @keyframes showIcon {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes pulseGlow {
    0%, 100% {
      box-shadow: 0 0 0 0 currentColor;
    }
    50% {
      box-shadow: 0 0 0 4px transparent;
    }
  }

  .feature-item .icon:hover {
    animation: pulseGlow 1.5s infinite;
  }

  /* تأثير اللمس على الأجهزة المحمولة */
  @media (hover: none) and (pointer: coarse) {
    .feature-item .icon:active {
      transform: scale(1.08) rotate(1deg);
    }
  }
`;

export default Card;