import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Checkbox from '../components/ui/Checkbox'
import Radio from '../components/ui/Radio'
import Toggle from '../components/ui/Toggle'
import Badge from '../components/ui/badge/Badge'
import StatusBadge from '../components/ui/badge/StatusBadge'
import Modal from '../components/ui/Modal'
import Alert from '../components/ui/Alert'
import Tabs from '../components/ui/Tabs'
import Accordion from '../components/ui/Accordion'
import Pagination from '../components/ui/Pagination'
import Progress from '../components/ui/Progress'
import CircularProgress from '../components/ui/CircularProgress'
import Tooltip from '../components/ui/Tooltip'
import Avatar from '../components/ui/Avatar'
import Card from '../components/Card'
import { useToast } from '../components/notifications/ToastProvider'
import { FiHome, FiUser, FiSettings } from 'react-icons/fi'

export default function ComponentShowcase() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('buttons')
  const { toast } = useToast()

  const tabs = [
    { id: 'buttons', label: 'Buttons', content: <ButtonsSection /> },
    { id: 'inputs', label: 'Inputs', content: <InputsSection /> },
    { id: 'cards', label: 'Cards', content: <CardsSection /> },
    { id: 'modals', label: 'Modals', content: <ModalsSection /> },
    { id: 'badges', label: 'Badges', content: <BadgesSection /> },
  ]

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Component Showcase
      </h1>
      <Tabs tabs={tabs} defaultTab="buttons" onChange={setActiveTab} />
    </div>
  )
}

function ButtonsSection() {
  const { toast } = useToast()
  return (
    <div className="space-y-6">
      <Card title="Button Variants">
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="gradient">Gradient</Button>
        </div>
      </Card>
      <Card title="Button Sizes">
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Card>
      <Card title="Button States">
        <div className="flex flex-wrap gap-4">
          <Button>Normal</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </div>
      </Card>
    </div>
  )
}

function InputsSection() {
  return (
    <div className="space-y-6">
      <Card title="Text Input">
        <Input placeholder="Enter text..." />
      </Card>
      <Card title="Input with Error">
        <Input error placeholder="Error state" />
      </Card>
      <Card title="Input with Success">
        <Input success placeholder="Success state" />
      </Card>
    </div>
  )
}

function CardsSection() {
  return (
    <div className="space-y-6">
      <Card title="Basic Card">
        <p>This is a basic card component.</p>
      </Card>
    </div>
  )
}

function ModalsSection() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="space-y-6">
      <Card title="Modal">
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Example Modal">
          <p>This is a modal content.</p>
        </Modal>
      </Card>
    </div>
  )
}

function BadgesSection() {
  return (
    <div className="space-y-6">
      <Card title="Badge Variants">
        <div className="flex flex-wrap gap-4">
          <Badge variant="default">Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="error">Error</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="info">Info</Badge>
        </div>
      </Card>
      <Card title="Status Badges">
        <div className="flex flex-wrap gap-4">
          <StatusBadge status="pending" />
          <StatusBadge status="confirmed" />
          <StatusBadge status="delivered" />
          <StatusBadge status="cancelled" />
        </div>
      </Card>
    </div>
  )
}

