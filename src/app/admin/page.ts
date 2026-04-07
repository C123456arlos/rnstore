

import { redirect } from 'next/navigation'
import React from 'react'

function Admin() {
    return redirect('/admin/dashboard')
}

export default Admin