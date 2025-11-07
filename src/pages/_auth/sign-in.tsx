import { createFileRoute, Link } from '@tanstack/react-router'
import { Logo } from '../../components/Logo'
import { LoginForm } from '../../components/LoginForm'

export const Route = createFileRoute('/_auth/sign-in')({
  component: SignIn,
  head: () => ({
    meta: [
      {
        title: 'Sign in | Syntax Wear'
      },
    ],
  }),
})

function SignIn() {
  return (
    <section className='bg-[#f5f5f5] h-screen w-full flex justify-center items-center p-5'>
      <div className='w-[450px] bg-white rounded-[18px] p-10'>
        <div className='flex flex-col'>
          <Logo />
          <h2 className='text-black font-bold text-[21px] mb-2'>Sign in</h2>
          <p className='text-[#000000a8] text-sm mb-5'>Choose how you'd like to sign in</p>
          <button className='w-full py-4 bg-[#5433EB] rounded-xl text-base text-white font-semibold cursor-pointer'>Sign in with shop</button>
          <div className="flex items-center my-4 text-sm text-black">
            <span className="flex-1 border-t border-gray-300"></span>
            <span className="px-3">or</span>
            <span className="flex-1 border-t border-gray-300"></span>
          </div>
          <LoginForm />
          <p className='text-black mt-3.5'>
            Ainda não possui uma conta?
            <Link to='/sign-up' className='ml-1 text-[#5433EB]'>Cadastre-se!</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
