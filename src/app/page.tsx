
import Image from "next/image";
import styles from "./page.module.css";
import { LoginForm } from "@/components/login/LoginForm";
import { CommunityInput } from "@/components/post_editor/CommunityInput";
import { CommunitySelector } from "@/components/comunity_editor/CommunitySelector";
import dynamic from "next/dynamic";
import { PostEditor } from "@/components/post_editor/PostEditor";
import { LemmyContext } from "@/contexts/lemmyContext";
import { Provider } from "react-redux";
import { LoggedIn } from "@/components/login/loggedIn";



export default function Home() {
  return (
    <div className={styles.background}>
      <h1>Multilem</h1>
      <main className={styles.main}>
        <div >

          <h2>Your account</h2>
          <LoggedIn />
          <h2>Create post</h2>
          <PostEditor />
        </div>
      </main>
    </div>
  );
}
