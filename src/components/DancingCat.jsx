import { useState } from 'react'
import catSvg from '../assets/images/cat.svg'
import { useAnimation } from '../hooks/useAnimation'
import './DancingCat.css'

const DancingCat = () => {
  const { isAnimating, animationSpeed, toggleAnimation, changeSpeed } = useAnimation()
  const [showSpeedControl, setShowSpeedControl] = useState(false)

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}
        onClick={toggleAnimation}
        style={{ animationDuration: `${2 / animationSpeed}s` }}
      >
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>

      <div className="controls">
        <div className="button-group">
          <button
            className={`dance-button ${isAnimating ? 'stop' : 'start'}`}
            onClick={toggleAnimation}
          >
            {isAnimating ? '멈추기 ⏸️' : '춤추기 ▶️'}
          </button>

          <button
            className="speed-toggle-button"
            onClick={() => setShowSpeedControl(!showSpeedControl)}
          >
            속도 조절 ⚙️
          </button>
        </div>

        {showSpeedControl && (
          <div className="speed-control">
            <label htmlFor="speed-slider">춤 속도: {animationSpeed}x</label>
            <input
              id="speed-slider"
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={animationSpeed}
              onChange={(e) => changeSpeed(parseFloat(e.target.value))}
              className="speed-slider"
            />
            <div className="speed-labels">
              <span>느림</span>
              <span>보통</span>
              <span>빠름</span>
            </div>
          </div>
        )}

        <p className="instruction">
          {isAnimating
            ? `고양이가 ${animationSpeed}배속으로 춤을 추고 있어요! 🎵`
            : '고양이를 클릭하거나 버튼을 눌러 춤을 시작하세요! (스페이스바로도 가능)'
          }
        </p>

        <div className="keyboard-hint">
          <small>💡 키보드 단축키: 스페이스바로 시작/정지</small>
        </div>
      </div>
    </div>
  )
}

export default DancingCat