import { useSignupMutation } from "@/features/auth/api/authApi";

export function useSignup() {
  const [signupMutation, { isLoading, error }] = useSignupMutation();

  async function signup(userData) {
    const result = await signupMutation(userData).unwrap();

    return result;
  }

  return { signup, isLoading, error };
}
