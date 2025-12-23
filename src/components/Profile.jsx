const Profile = ({ person }) => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <img src={person.imgSrc} alt="profile" className="w-32 mx-auto rounded" />
      <h2 className="text-xl font-bold text-center">{person.fullName}</h2>
      <p className="text-center">{person.profession}</p>
      <p className="text-sm text-gray-600">{person.bio}</p>
    </div>
  );
};

export default Profile;
