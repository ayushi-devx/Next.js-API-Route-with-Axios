import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-lg w-screen h-screen flex items-center justify-center">
      <div>
        todo application
    <br />
    <Link  className="text-md border m-2" href="/signin" >sign in to todo app</Link>
    <br />
    <Link className="text-md border m-2" href="/signup">sign up to todo app</Link>
      </div>
    </div>

    

  );
}
