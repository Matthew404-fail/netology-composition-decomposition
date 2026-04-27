/**
 * Отображение даты и времени
 */
const CurrentDate = () => {
  const now = new Date();

  return (
    <span className="news-current-date">
      {now.toLocaleString('ru-RU', {
        day: 'numeric',
        month: 'long',
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
      })}
    </span>
  );
};

export default CurrentDate;
