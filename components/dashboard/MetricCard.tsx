import { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

interface MetricCardProps {
    title: string
    value: number
    icon: LucideIcon
    color: 'blue' | 'green' | 'purple' | 'yellow' | 'red'
    change?: number
    changeType?: 'increase' | 'decrease'
    prefix?: string
    suffix?: string
}

const colorClasses = {
    blue: 'bg-primary-500',
    green: 'bg-success-500',
    purple: 'bg-primary-600',
    yellow: 'bg-warning-500',
    red: 'bg-error-500',
}

export default function MetricCard({
    title,
    value,
    icon: Icon,
    color,
    change,
    changeType,
    prefix = '',
    suffix = ''
}: MetricCardProps) {
    const formatValue = (val: number) => {
        if (prefix === '$') {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
            }).format(val)
        }
        return new Intl.NumberFormat('en-US').format(val)
    }

    return (
        <div className="metric-card">
            <div className="flex items-center">
                <div className="flex-shrink-0">
                    <div className={clsx('p-3 rounded-lg', colorClasses[color])}>
                        <Icon className="h-6 w-6 text-white" />
                    </div>
                </div>
                <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
                    <p className="text-2xl font-semibold text-gray-900">
                        {formatValue(value)}{suffix}
                    </p>
                </div>
            </div>

            {change !== undefined && (
                <div className="mt-4 flex items-center">
                    <div className={clsx(
                        'flex items-center text-sm',
                        changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    )}>
                        {changeType === 'increase' ? (
                            <TrendingUp className="h-4 w-4 mr-1" />
                        ) : (
                            <TrendingDown className="h-4 w-4 mr-1" />
                        )}
                        <span className="font-medium">{Math.abs(change)}%</span>
                    </div>
                    <span className="text-gray-500 text-sm ml-2">vs last month</span>
                </div>
            )}
        </div>
    )
}