import AuthClient from '@/modules/auth/services/auth-client';
import router from '@/router';
export async function guestGuard() {
  const result = await AuthClient.checkUsertoken()
  console.log('result', result)
  if(!!result && result?.data?.success && result?.data?.data.user)
  {
    router.replace('/home');
  }
}