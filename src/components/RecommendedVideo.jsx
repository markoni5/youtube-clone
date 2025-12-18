import { useState, useEffect } from "react";
import axios from "axios";
import { api_key, converter } from "../data";
import moment from "moment";

import { useNavigate } from "react-router-dom";

export default function RecommendedVideo({ categoryId }) {
  const [recommended, setRecommended] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(
        `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=US&videoCategoryId=${categoryId}&maxResults=20&key=${api_key}`
      )
      .then((response) => setRecommended(response.data.items || []))
      .catch((error) =>
        console.error("Error fetching recommended videos:", error)
      );
  }, [categoryId]);

  return (
    <div className="lg:w-1/3 lg:pl-8 mt-10 lg:mt-0 space-y-6">
      <h2 className="font-bold text-lg">Recommended</h2>

      {recommended.map((video) => (
        <div
          key={video.id}
          className="flex space-x-3 cursor-pointer"
          onClick={() => navigate(`/video/${categoryId}/${video.id}`)}
        >
          <img
            src={video.snippet?.thumbnails?.medium?.url}
            alt={video.snippet?.title}
            className="w-40 h-24 rounded-lg object-cover"
          />
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm line-clamp-2">
              {video.snippet?.title}
            </h3>
            <p className="text-xs text-gray-500">
              {video.snippet?.channelTitle}
            </p>

            <p className="text-xs text-gray-500">
              {converter(video.statistics.viewCount)} views •{" "}
              {moment(video.snippet.publishedAt).fromNow()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
