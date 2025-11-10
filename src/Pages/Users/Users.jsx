import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { makeAdmin } from "../../Redux/Slices/UsersSlice";
import "./Users.scss";

const Users = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.list);

  const handleMakeAdmin = (id) => {
    dispatch(makeAdmin(id));
  };

  return (
    <div className="usersPage">
      <h1>Users</h1>

      <table className="userTable">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Preferences</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.firstName} {user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.preferredCategories?.join(", ")}</td>
              <td className={user.role === "admin" ? "adminRole" : "userRole"}>
                {user.role}
              </td>

              <td>
                {user.role === "admin" ? (
                  <button className="adminDoneBtn" disabled>
                    Admin
                  </button>
                ) : (
                  <button
                    className="makeAdminBtn"
                    onClick={() => handleMakeAdmin(user.id)}
                  >
                    Make Admin
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Users;