import PlayVideo from "./components/PlayVideo";
import Navbar from "./components/Navbar";
import { useParams } from "react-router-dom";

export default function VideoPage() {
  const { videoId, categoryId } = useParams();

  return (
    <div className="">
      <Navbar />
      <PlayVideo videoId={videoId} categoryId={categoryId} />
    </div>
  );
}
