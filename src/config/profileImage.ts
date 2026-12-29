const profileImage = (userName: string): string => {
  const modifyName = userName.split(" ").join("+");

  return `https://ui-avatars.com/api/?name=${modifyName}&size=128&background=random&bold=true`;
};

export default profileImage;
