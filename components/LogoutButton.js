import { signOut } from "@/auth";

export default function LogoutButton({ className = "nav-button" }) {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button className={className} type="submit">
        Sign out
      </button>
    </form>
  );
}
