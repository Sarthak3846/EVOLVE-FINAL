import { render, screen, fireEvent } from '@testing-library/react'
import { ProfileMenu } from './ProfileMenu'

describe('ProfileMenu', () => {
  const mockProps = {
    username: 'Test User',
    avatarUrl: '/test-avatar.jpg'
  }

  it('renders username and avatar', () => {
    render(<ProfileMenu {...mockProps} />)
    
    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByAltText("Test User's avatar")).toBeInTheDocument()
  })

  it('shows dropdown menu when clicked', () => {
    render(<ProfileMenu {...mockProps} />)
    
    const trigger = screen.getByLabelText('Profile menu')
    fireEvent.click(trigger)
    
    expect(screen.getByText('Account Settings')).toBeInTheDocument()
    expect(screen.getByText('Manage Subscription')).toBeInTheDocument()
    expect(screen.getByText('Log Out')).toBeInTheDocument()
  })

  it('closes dropdown when clicking outside', () => {
    render(<ProfileMenu {...mockProps} />)
    
    const trigger = screen.getByLabelText('Profile menu')
    fireEvent.click(trigger)
    
    expect(screen.getByText('Account Settings')).toBeInTheDocument()
    
    // Click outside
    fireEvent.click(document.body)
    
    expect(screen.queryByText('Account Settings')).not.toBeInTheDocument()
  })

  it('handles keyboard navigation', () => {
    render(<ProfileMenu {...mockProps} />)
    
    const trigger = screen.getByLabelText('Profile menu')
    
    // Open with Enter key
    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(screen.getByText('Account Settings')).toBeInTheDocument()
    
    // Close with Escape key
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByText('Account Settings')).not.toBeInTheDocument()
  })
})
