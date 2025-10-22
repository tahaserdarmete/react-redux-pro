import {MdPostAdd} from "react-icons/md";
import {useDispatch} from "react-redux";
import {modalFunc} from "../redux/modalSlice";
import {searchDataFunc, sortingDataFunc} from "../redux/dataSlice";

const Header = () => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between bg-indigo-600 text-white px-4 py-3">
      <div className="text-3xl">REACT UYGULAMA</div>
      <div className="flex items-center gap-5">
        <div className="text-black rounded-lg">
          <select
            onChange={(e) => dispatch(sortingDataFunc(e.target.value))}
            name=""
            id=""
            className="h-10 bg-white rounded-lg"
          >
            <option value="asc" selected disabled>
              SEÇİNİZ
            </option>
            <option value="asc">ARTAN</option>
            <option value="desc">AZALAN</option>
          </select>
        </div>

        <input
          onChange={(e) => dispatch(searchDataFunc(e.target.value))}
          type="text"
          placeholder="Arama yapınız..."
          className="h-10 rounded-lg px-4 bg-white text-black"
        />

        <div
          onClick={() => dispatch(modalFunc())}
          className="bg-indigo-800 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
        >
          <MdPostAdd size={24} />
        </div>
      </div>
    </div>
  );
};

export default Header;
