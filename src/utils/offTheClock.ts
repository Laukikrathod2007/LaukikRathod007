const INDIA_TIME_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

const INDIA_HOUR_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  hourCycle: 'h23',
});

export function formatIndiaTime(date: Date): string {
  return INDIA_TIME_FORMATTER.format(date).replace(/\u202f|\u00a0/g, ' ');
}

export function getIndiaHour(date: Date): number {
  const parsed = Number.parseInt(INDIA_HOUR_FORMATTER.format(date), 10);
  return Number.isNaN(parsed) ? 0 : parsed % 24;
}

export function getPuneActivityStatus(date: Date): {
  cityLine: string;
  phaseNote: string;
} {
  const hour = getIndiaHour(date);
  if (hour >= 1 && hour < 6) {
    return {
      cityLine: 'in Pune · offline / recharging',
      phaseNote: 'Away from keyboard · Back at dawn',
    };
  }
  if (hour >= 6 && hour < 10) {
    return {
      cityLine: 'in Pune · early DSA & coffee',
      phaseNote: 'Morning contest warmups & notes',
    };
  }
  return {
    cityLine: 'in Pune · probably building',
    phaseNote: 'Shipping systems or debugging pipelines',
  };
}
