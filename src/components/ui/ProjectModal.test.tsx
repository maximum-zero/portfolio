import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ProjectModal from './ProjectModal'
import { PROJECTS } from '@/data/projects'

const project = PROJECTS[0]

describe('ProjectModal', () => {
  it('project title을 렌더한다', () => {
    render(<ProjectModal project={project} onClose={vi.fn()} />)
    expect(screen.getByText(project.title)).toBeTruthy()
  })

  it('닫기 버튼 클릭 시 onClose를 호출한다', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={project} onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('닫기'))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('접근성 속성이 있는 dialog로 렌더하고 닫기 버튼에 초점을 둔다', () => {
    render(<ProjectModal project={project} onClose={vi.fn()} />)
    const dialog = screen.getByRole('dialog', { name: project.title })

    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByLabelText('닫기')).toHaveFocus()
  })

  it('Escape 입력 시 닫고 트리거로 포커스를 복귀한다', () => {
    const onClose = vi.fn()
    const trigger = document.createElement('button')
    document.body.appendChild(trigger)

    render(<ProjectModal project={project} onClose={onClose} triggerRef={{ current: trigger }} />)
    fireEvent.keyDown(window, { key: 'Escape' })

    expect(onClose).toHaveBeenCalledOnce()
    expect(trigger).toHaveFocus()
  })
})
