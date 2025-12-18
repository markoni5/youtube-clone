import HomeIcon from "@mui/icons-material/Home";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import TvIcon from "@mui/icons-material/Tv";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import image from "../assets/thumbnail2.png";

export default function SideMenu({ sidebar, category, setCategory }) {
  return (
    <div className={`ml-7 mt-5 px-1.5 fixed`}>
      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer ${
          category === 0 ? "pb-1.5 border-b-red-500 " : ""
        }`}
        onClick={() => setCategory(0)}
      >
        <HomeIcon
          className={` ${
            category === 0 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>Home</p>
      </div>

      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer ${
          category === 20 ? "pb-1.5 border-b-red-500 " : ""
        }`}
        onClick={() => setCategory(20)}
      >
        <SportsEsportsIcon
          className={` ${
            category === 20 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>Gaming</p>
      </div>

      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer ${
          category === 2 ? "pb-1.5 border-b-red-500 " : ""
        }`}
        onClick={() => setCategory(2)}
      >
        <AgricultureIcon
          className={` ${
            category === 2 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>Automobiles</p>
      </div>

      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer 
        }`}
        onClick={() => setCategory(17)}
      >
        <SportsBasketballIcon
          className={` ${
            category === 17 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>Sports</p>
      </div>

      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer ${
          category === 24 ? "pb-1.5 border-b-red-500 " : ""
        }`}
        onClick={() => setCategory(24)}
      >
        <TvIcon
          className={` ${
            category === 24 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>Entertainment</p>
      </div>

      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer ${
          category === 10 ? "pb-1.5 border-b-red-500 " : ""
        }`}
        onClick={() => setCategory(10)}
      >
        <LibraryMusicIcon
          className={` ${
            category === 10 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>Musics</p>
      </div>

      <div
        className={`flex items-center  space-x-3  text-zinc-400  mb-6 cursor-pointer ${
          category === 25 ? "pb-1.5 border-b-red-500 " : ""
        }`}
        onClick={() => setCategory(25)}
      >
        <NewspaperIcon
          className={` ${
            category === 25 ? "pb-1.5 border-b-red-600 border-b-2" : ""
          }`}
        />
        <p className={`${sidebar ? "" : "hidden"}`}>News</p>
      </div>

      <hr
        className={` mb-2 bg-zinc-200 h-0.5 border-none ${
          sidebar ? "" : "w-7"
        }`}
      />

      <div>
        <h3 className={` text-gray-600 ${sidebar ? "" : "hidden"}`}>
          Subscribed
        </h3>

        <div className="flex items-center space-x-3 text-zinc-400 my-6 cursor-pointer">
          <img src={image} alt="" className="w-6 h-6 rounded-full" />

          <p className={`${sidebar ? "" : "hidden"}`}>MrBeast</p>
        </div>
      </div>
    </div>
  );
}
