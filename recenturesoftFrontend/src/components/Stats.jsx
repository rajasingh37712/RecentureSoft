import { useEffect, useRef, useState } from 'react'

const stats = [
  { val: 2500, suffix: '+', label: 'Total Projects' },
  { val: 1200, suffix: '+', label: 'Global Customers' },
  { val: 30, suffix: '+', label: 'Industries' },
  { val: 1000, suffix: '+', label: "Mobile App's" },
]

const useCounter = (target, active) => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = Math.ceil(target / 60)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 25)
    return () => clearInterval(timer)
  }, [active, target])
  return count
}

const StatItem = ({ val, suffix, label, active }) => {
  const count = useCounter(val, active)
  return (
    <div className="stat-item">
      <h2>{count.toLocaleString()}{suffix}</h2>
      <p>{label}</p>
    </div>
  )
}

const Stats = () => {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true) }, { threshold: 0.4 })
    if (ref.current) o.observe(ref.current)
    return () => o.disconnect()
  }, [])

  return (
    <section className="stats-section" ref={ref}>
      <div className="container">
        <div className="row justify-content-center">
          {stats.map((s, i) => (
            <div className="col-6 col-md-3" key={s.label}>
              <div className="d-flex">
                {i > 0 && <div className="stat-divider d-none d-md-block" />}
                <StatItem {...s} active={active} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
