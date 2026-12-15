export const MIN_MINUTES = 15;
export const MAX_MINUTES = 120;
export const MAI_MAX_MINUTES = 240;

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function checkDuration(startTime, endTime, roomId) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';
  const maxMinutes = Number(roomId) === 3 ? MAI_MAX_MINUTES : MAX_MINUTES;
  if (length > maxMinutes) {
    return `Mỗi lịch dài tối đa ${maxMinutes / 60} giờ`;
  }
  return null;
}
