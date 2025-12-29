export default function Profile() {
  const user = JSON.parse(localStorage.getItem("popxUser"));

  return (
    <div className="container">
      <h2>Account Settings</h2>
      <h3>{user?.name}</h3>
      <p>{user?.email}</p>

      <p>
        Lorem ipsum dolor sit amet, consectetur sadipscing elitr,
        sed diam nonumy eirmod tempor.
      </p>
    </div>
  );
}