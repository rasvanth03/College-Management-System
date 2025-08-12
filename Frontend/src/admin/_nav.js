import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilDescription,
  cilLibrary,
  cilNotes,
  cilPeople,
  cilPlus,
  cilSpeedometer,
  cilStar,
  cilUser
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavTitle,
    name: 'Admin Portal',
  },
  {
    component: CNavGroup,
    name: 'Dashboard',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
    items: [],
  },
  {
    component: CNavGroup,
    name: 'Add New',
    to: '/base',
    icon: <CIcon icon={cilPlus} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Admin',
        to: '/base/addadmin',
      },
      {
        component: CNavItem,
        name: 'View Admin',
        to: '/base/viewadmin',
      }
    ]
  },
  {
    component: CNavGroup,
    name: 'Students',
    to: '/base',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Students',
        to: '/allstudent',
      },
      {
        component: CNavItem,
        name: 'View Students',
        to: '/viewstudent',
      }
    ]
  },
  {
    component: CNavGroup,
    name: 'Faculty',
    to: '/dashboard',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Faculty',
        to: '/allfaculty',
      },
      {
        component: CNavItem,
        name: 'View Faculty',
        to: '/viewfaculty',
      }
    ]
  },
  {
    component: CNavGroup,
    name: 'Courses',
    to: '/courses',
    icon: <CIcon icon={cilLibrary} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Course',
        to: '/courses/addcourse',
      },
      {
        component: CNavItem,
        name: 'View Course',
        to: '/courses/viewcourses',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Subjects',
    icon: <CIcon icon={cilNotes} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Subject',
        to: '/icons/coreui-icons',
      },
      {
        component: CNavItem,
        name: 'View Subject',
        to: '/icons/flags',
      },
    ],
  },
]

export default _nav
