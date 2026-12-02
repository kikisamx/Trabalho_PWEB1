import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import CookieBanner from './CookieBanner'
import { COOKIES, NOMES_PAGINAS, getCookie, setCookie } from '../utils/cookies'
import { lerSessao, salvarSessao } from '../utils/armazenamento'

export default function Layout() {
  const { pathname } = useLocation()
  const [aceite, setAceite] = useState(() => getCookie(COOKIES.ACEITE))
  const [anterior] = useState(() => {
    const antes = getCookie(COOKIES.ULTIMA_PAGINA)
    return antes && NOMES_PAGINAS[antes] ? antes : null
  })
  const [busca, setBusca] = useState(() => lerSessao('filtro_busca', ''))

  useEffect(() => {
    salvarSessao('filtro_busca', busca)
  }, [busca])

  useEffect(() => {
    if (aceite === 'sim') setCookie(COOKIES.ULTIMA_PAGINA, pathname, 30)
  }, [pathname, aceite])

  return (
    <>
      <Header busca={busca} setBusca={setBusca} />
      <Outlet context={{ aceite, anterior, busca }} />
      <Footer />
      <CookieBanner aceite={aceite} onEscolher={setAceite} />
    </>
  )
}