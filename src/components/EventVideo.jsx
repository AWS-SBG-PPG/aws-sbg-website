export default function EventVideo({ event }) {
  if (!event.videoUrl) return null;

  return (
    <video
      className="event-video"
      autoPlay
      muted
      loop
      disablePictureInPicture
      playsInline
      poster={event.image}
      aria-label={`${event.title} video`}
    >
      <source src={event.videoUrl} type="video/mp4" />
      <a href={event.videoUrl}>Download the event video</a>
    </video>
  );
}
