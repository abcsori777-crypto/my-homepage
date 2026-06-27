import { useCountUp } from '../../hooks/useCountUp'

interface AnimatedNumberProps {
  value: number
  suffix?: string
  prefix?: string
  isActive: boolean
  className?: string
}

export default function AnimatedNumber({ value, suffix = '', prefix = '', isActive, className = '' }: AnimatedNumberProps) {
  const count = useCountUp(value, 1500, isActive)
  return (
    <span className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
