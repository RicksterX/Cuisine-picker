import React, { useEffect, useRef, useState } from 'react'
import createSpinSound from '../sound/spinSound'

function randBetween(min, max){return Math.random()*(max-min)+min}

export default function CuisineWheel({ cuisines=[] }){
  const wheelRef = useRef(null)
  const soundRef = useRef(null)
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [winner, setWinner] = useState(null)
  const [duration, setDuration] = useState(5)

  useEffect(()=>{
    soundRef.current = createSpinSound()
    return ()=>{
      if(soundRef.current) soundRef.current.stop()
    }
  },[])

  useEffect(()=>{
    const el = wheelRef.current
    if(!el) return
    function onEnd(){
      setSpinning(false)
      if(soundRef.current) {
        soundRef.current.stop()
        soundRef.current.tick()
      }
      // determine winner
      const slice = 360 / Math.max(1, cuisines.length)
      const normalized = ((rotation % 360) + 360) % 360
      const index = Math.floor((360 - normalized + slice/2) % 360 / slice) % cuisines.length
      setWinner(cuisines[index])
    }
    el.addEventListener('transitionend', onEnd)
    return ()=>el.removeEventListener('transitionend', onEnd)
  },[rotation,cuisines])

  function spin(){
    if(spinning || cuisines.length===0) return
    setWinner(null)
    const spins = Math.floor(randBetween(3,6))
    const targetIndex = Math.floor(Math.random()*cuisines.length)
    const slice = 360 / cuisines.length
    const randomOffset = randBetween(-slice/2 + 6, slice/2 - 6)
    const degrees = spins*360 + (360 - (targetIndex*slice + slice/2)) + randomOffset
    const dur = Math.max(4, 2 + spins) // approx duration in seconds
    setDuration(dur)
    setSpinning(true)
    if(soundRef.current) soundRef.current.start(dur)
    requestAnimationFrame(()=>{
      setRotation((r)=>r+degrees)
    })
  }

  const sliceColors = ['#ff7a18','#ffd54f','#8ad4ff','#ff8ad1','#a7ff83','#b39ddb']
  const n = Math.max(1, cuisines.length)
  const gradientStops = cuisines.map((c,i)=>{
    const color = sliceColors[i % sliceColors.length]
    const start = (i*(360/n)).toFixed(2)
    const end = (((i+1)*(360/n))).toFixed(2)
    return `${color} ${start}deg ${end}deg`
  }).join(', ')

  return (
    <div className="wheel-wrap">
      <div className="pointer" />
      <div
        ref={wheelRef}
        className="wheel"
        style={{
          transform: `rotate(${rotation}deg)`,
          background: `conic-gradient(${gradientStops})`,
          transitionDuration: `${duration}s`
        }}
      >
        <div className="center">SPIN</div>
      </div>

      <div style={{position:'absolute',bottom:-8}}>
        <button onClick={spin} disabled={spinning} style={{padding:'10px 16px',borderRadius:8}}>{spinning? 'Spinning…':'Spin the Wheel'}</button>
        {winner && (
          <div className="winner">
            <img src={winner.imageUrl} alt={winner.name} />
            <div>
              <strong>{winner.name}</strong>
              <div style={{color:'#9aa4b2',fontSize:13}}>Winner!</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
