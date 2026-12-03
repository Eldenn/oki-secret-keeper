import { createFileRoute } from '@tanstack/react-router'

import { Keeper } from '@/components/keeper/keeper'

export const Route = createFileRoute('/')({
  component: Keeper,
})
