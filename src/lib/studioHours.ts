export interface StudioStatus {
  isOpen: boolean;
  labelEn: string;
  labelTa: string;
  detailEn: string;
  detailTa: string;
}

/**
 * Evaluates whether DSR Photo Point is currently open in IST (Asia/Kolkata).
 * Studio hours: Monday–Saturday, 9:00 AM – 9:00 PM IST. Sunday closed.
 */
export function getStudioStatus(now: Date = new Date()): StudioStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const hour = rawHour === 24 ? 0 : rawHour;

  const isSunday = weekday === "Sun";
  const isOpen = !isSunday && hour >= 9 && hour < 21;

  if (isOpen) {
    return {
      isOpen: true,
      labelEn: "Open now",
      labelTa: "இப்போது திறந்துள்ளது",
      detailEn: "Call or WhatsApp until 9:00 PM",
      detailTa: "இரவு 9 மணி வரை அழைக்கலாம் / WhatsApp",
    };
  }

  if (isSunday) {
    return {
      isOpen: false,
      labelEn: "Closed today (Sunday)",
      labelTa: "இன்று விடுமுறை (ஞாயிறு)",
      detailEn: "Opens Monday at 9:00 AM · Leave a WhatsApp message",
      detailTa: "திங்கள் காலை 9 மணிக்கு திறக்கும் · WhatsApp அனுப்பவும்",
    };
  }

  if (hour < 9) {
    return {
      isOpen: false,
      labelEn: "Opens today at 9:00 AM",
      labelTa: "இன்று காலை 9 மணிக்கு திறக்கும்",
      detailEn: "Leave a WhatsApp message for an early reply",
      detailTa: "விரைவான பதிலுக்கு WhatsApp அனுப்பவும்",
    };
  }

  const nextDayEn = weekday === "Sat" ? "Monday" : "tomorrow";
  const nextDayTa = weekday === "Sat" ? "திங்கள்" : "நாளை";

  return {
    isOpen: false,
    labelEn: `Closed · Opens ${nextDayEn} 9:00 AM`,
    labelTa: `மூடப்பட்டுள்ளது · ${nextDayTa} காலை 9 மணிக்கு திறக்கும்`,
    detailEn: "Leave a WhatsApp message anytime",
    detailTa: "எப்போது வேண்டுமானாலும் WhatsApp அனுப்பவும்",
  };
}
