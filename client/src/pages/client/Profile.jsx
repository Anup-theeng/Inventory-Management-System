function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="client-profile">

      <div className="client-page-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your account information.</p>
        </div>
      </div>

      <div className="profile-card">

        <div className="profile-avatar">
          {user?.username?.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">

          <h2>{user?.username}</h2>

          <p>
            <strong>Username:</strong>{" "}
            {user?.username}
          </p>

          <p>
            <strong>Account type:</strong>{" "}
            Client
          </p>

        </div>

      </div>

    </div>
  );
}

export default Profile;