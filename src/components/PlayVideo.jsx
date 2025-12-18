// External Components
import RecommendedVideo from "./RecommendedVideo";

// Icons
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbDownOutlinedIcon from "@mui/icons-material/ThumbDownOutlined";
import share from "../assets/share.png";

import { useEffect, useState } from "react";
import { api_key, converter } from "../data";
import axios from "axios";
import moment from "moment";

function PlayVideo({ videoId, categoryId }) {
  const [videoData, setVideoData] = useState(null); // single video object
  const [channelData, setChannelData] = useState(null); // single channel object
  const [comments, setComments] = useState([]); // array of comments
  const [showFullDesc, setShowFullDesc] = useState(false);

  useEffect(() => {
    if (!videoId) return;

    axios
      .get(
        `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${api_key}`
      )
      .then((response) => {
        if (response.data.items.length === 0) return;
        const video = response.data.items[0];
        setVideoData(video);

        const channelId = video.snippet.channelId;
        return axios.get(
          `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${api_key}`
        );
      })
      .then((channelResponse) => {
        if (channelResponse?.data.items.length > 0) {
          setChannelData(channelResponse.data.items[0]);
        }
      })
      .catch((error) => {
        console.error("Error fetching video/channel:", error);
      });
  }, [videoId]);

  console.log(categoryId);

  useEffect(() => {
    if (!videoId) return;

    axios
      .get(
        `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&key=${api_key}`
      )
      .then((response) => {
        setComments(response.data.items || []);
      })
      .catch((error) => {
        console.error("Error fetching comments:", error);
      });
  }, [videoId]);

  return (
    <div className="flex flex-col lg:flex-row px-4 md:px-5 lg:px-10 mt-20 text-white  bg-slate-950 ">
      {/* Left Side: Main Video + Comments */}
      <div className="flex-1 lg:w-2/3">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="Video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          className="w-full h-110 rounded-2xl"
        ></iframe>

        {videoData && (
          <>
            <h1 className="font-bold mt-4 text-base md:text-lg lg:text-xl">
              {videoData.snippet.title}
            </h1>
            <div className="mt-2 text-gray-600 text-sm">
              <p>
                {parseInt(videoData.statistics.viewCount).toLocaleString()}{" "}
                views • {moment(videoData.snippet.publishedAt).fromNow()}
              </p>
            </div>
          </>
        )}

        {/* Channel Info + Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-4 space-y-4 md:space-y-0">
          <div className="flex items-center">
            {channelData?.snippet?.thumbnails?.default?.url && (
              <img
                src={channelData.snippet.thumbnails.default.url}
                alt={channelData.snippet.title}
                className="w-10 h-10 rounded-full cursor-pointer"
              />
            )}

            <div className="flex flex-col justify-center ml-2">
              {videoData && (
                <h3 className="m-0 font-bold cursor-pointer">
                  {videoData.snippet.channelTitle}
                </h3>
              )}
              {channelData?.statistics?.subscriberCount && (
                <p className="m-0 text-sm">
                  {converter(channelData.statistics.subscriberCount)}{" "}
                  subscribers
                </p>
              )}
            </div>
            <button className="ml-4 md:ml-9 px-3 bg-red-500 rounded text-white h-10 cursor-pointer">
              Subscribe
            </button>
          </div>

          {videoData && (
            <div className="flex items-center space-x-4 md:space-x-8">
              <div className="flex items-center justify-between px-2 py-1.5 bg-slate-900 rounded-full text-white space-x-2 md:space-x-5">
                <div className="space-x-1.5 cursor-pointer">
                  <ThumbUpOutlinedIcon />
                  <span>{converter(videoData.statistics.likeCount)}</span>
                </div>
                <span className="h-7 text-gray-600">|</span>
                <ThumbDownOutlinedIcon className="cursor-pointer" />
              </div>

              <div className="flex items-center px-2 py-1.5 bg-slate-900 rounded-full text-white cursor-pointer">
                <img src={share} alt="" className="w-5 md:w-7" />
                <span className="ml-1">Share</span>
              </div>
            </div>
          )}
        </div>

        {videoData && (
          <div className=" bg-slate-900 mt-6 py-0.5 px-2 rounded-xl">
            <p
              className={`mt-5 text-gray-400 text-sm md:text-base ${
                showFullDesc ? "" : "max-h-16 overflow-hidden"
              }`}
            >
              {videoData.snippet.description}
            </p>
            <button
              onClick={() => setShowFullDesc(!showFullDesc)}
              className="text-blue-600 text-sm mt-2"
            >
              {showFullDesc ? "Show less" : "...more"}
            </button>
          </div>
        )}

        {/* Comment Section */}
        <hr className="mt-7 text-gray-300" />
        <div className="mt-4 space-y-6">
          {comments.map((comment) => {
            const snippet = comment.snippet.topLevelComment.snippet;
            return (
              <div key={comment.id} className="flex space-x-3">
                <img
                  src={snippet.authorProfileImageUrl}
                  alt={snippet.authorDisplayName}
                  className="w-10 h-10 rounded-full cursor-pointer"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-sm cursor-pointer">
                      {snippet.authorDisplayName}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {moment(snippet.publishedAt).fromNow()}
                    </span>
                  </div>
                  <p className="text-sm mt-1">{snippet.textDisplay}</p>
                  <div className="flex items-center space-x-4 mt-2 text-gray-600">
                    <ThumbUpOutlinedIcon
                      fontSize="small"
                      className="cursor-pointer"
                    />
                    <span>{snippet.likeCount}</span>
                    <ThumbDownOutlinedIcon
                      fontSize="small"
                      className="cursor-pointer"
                    />
                    <button className="text-xs font-semibold cursor-pointer">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <RecommendedVideo videoId={videoId} categoryId={categoryId} />
    </div>
  );
}

export default PlayVideo;
