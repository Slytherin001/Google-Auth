import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/actions/authActions";

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">User Profile</h1>
      {user ? (
        <pre className="bg-gray-100 p-3 rounded">
          {JSON.stringify(user, null, 2)}
        </pre>
      ) : (
        <p>Loading...</p>
      )}
      <button
        onClick={handleLogout}
        className="mt-3 bg-red-500 cursor-pointer text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
