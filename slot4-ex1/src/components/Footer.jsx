function Footer({ myProfile }) {
  return (
    <footer className="bg-dark text-white text-center p-3">
      <img
        src={myProfile.avatar}
        alt="avatar"
        width="60"
        className="rounded-circle mb-2"
      />
      <p>{myProfile.name}</p>
      <p>{myProfile.email}</p>
    </footer>
  );
}

export default Footer;
