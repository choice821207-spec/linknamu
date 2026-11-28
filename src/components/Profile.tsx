import Image from "next/image";

type Props = { name: string; bio: string; photo: string | null };

export default function Profile({ name, bio, photo }: Props) {
  return (
    <header className="profile">
      {photo ? (
        <Image className="avatar" src={photo} alt={`${name} 프로필 사진`} width={256} height={256} preload unoptimized={photo.startsWith("https://")} />
      ) : (
        <div className="avatar" aria-hidden="true">
          {name.charAt(0)}
        </div>
      )}
      <h1>{name}</h1>
      <p className="bio">{bio}</p>
    </header>
  );
}
