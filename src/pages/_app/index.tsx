import React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../../components/Hero'
import { Categories } from '../../components/Categories'
import { Gallery } from '../../components/Gallery'

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <React.Fragment>
      <Hero />
      <Categories />
      <Gallery />
    </React.Fragment>
  )
}
