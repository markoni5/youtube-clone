import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { api_key, converter } from "../data";
import moment from "moment";

function Feed({ category }) {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(
        `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${api_key}`
      )
      .then((response) => {
        setData(response.data.items);
      });
  }, [category]);

  return (
    <div className=" text-white  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-20  px-5">
      {Array.isArray(data) &&
        data.map((item) => (
          <Link
            key={item.id}
            to={`video/${item.snippet.categoryId}/${item.id}`}
            className="block hover:scale-[1.02] transition-transform duration-200"
          >
            {/* Thumbnail */}
            <div className="relative w-full aspect-video">
              <img
                src={item.snippet?.thumbnails?.medium?.url}
                alt={item.snippet.title}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            {/* Video Info */}
            <div className="mt-2">
              <h2 className="font-medium text-sm line-clamp-2">
                {item.snippet.title}
              </h2>
              <h3 className="text-xs text-gray-600 truncate">
                {item.snippet.channelTitle}
              </h3>
              <p className="text-xs text-gray-500">
                {converter(item.statistics.viewCount)} views •{" "}
                {moment(item.snippet.publishedAt).fromNow()}
              </p>
            </div>
          </Link>
        ))}
    </div>
  );
}

export default Feed;
