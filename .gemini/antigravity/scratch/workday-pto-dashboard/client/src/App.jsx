import { useState, useEffect } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

// Components (we will create these next)
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

function App() {
    const [balances, setBalances] = useState([])
    const [absences, setAbsences] = useState([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [requestForm, setRequestForm] = useState({
        startDate: '',
        endDate: '',
        absenceTypeId: ''
    })

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [balanceRes, absenceRes] = await Promise.all([
                    axios.get('/api/workday/pto-balances'),
                    axios.get('/api/workday/absences')
                ])
                setBalances(balanceRes.data)
                setAbsences(absenceRes.data)
            } catch (error) {
                console.error("Failed to fetch data", error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    const handleRequestSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        try {
            await axios.post('/api/workday/request-timeoff', requestForm)
            alert('Time off requested successfully!')
            // Refresh data
            const absenceRes = await axios.get('/api/workday/absences')
            setAbsences(absenceRes.data)
        } catch (error) {
            alert('Failed to request time off')
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>
    }

    return (
        <div className="min-h-screen bg-background p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">

                <header className="flex flex-col space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight">Workday PTO Dashboard</h1>
                    <p className="text-muted-foreground">Manage your time off and view balances.</p>
                </header>

                <div className="grid gap-6 md:grid-cols-3">
                    {balances.map((balance) => (
                        <motion.div
                            key={balance.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        {balance.typeName}
                                    </CardTitle>
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{balance.available} {balance.unit}</div>
                                    <p className="text-xs text-muted-foreground">
                                        Accrued: {balance.accrued} {balance.unit}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="grid gap-6 md:grid-cols-2">

                    <Card className="col-span-1">
                        <CardHeader>
                            <CardTitle>Request Time Off</CardTitle>
                            <CardDescription>Submit a new absence request.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleRequestSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="start-date">Start Date</Label>
                                        <Input
                                            id="start-date"
                                            type="date"
                                            required
                                            value={requestForm.startDate}
                                            onChange={(e) => setRequestForm({ ...requestForm, startDate: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="end-date">End Date</Label>
                                        <Input
                                            id="end-date"
                                            type="date"
                                            required
                                            value={requestForm.endDate}
                                            onChange={(e) => setRequestForm({ ...requestForm, endDate: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="type">Absence Type</Label>
                                    <Select
                                        onValueChange={(value) => setRequestForm({ ...requestForm, absenceTypeId: value })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {balances.map(b => (
                                                <SelectItem key={b.id} value={b.id}>{b.typeName}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Button type="submit" className="w-full" disabled={submitting}>
                                    {submitting ? 'Submitting...' : 'Submit Request'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="col-span-1">
                        <CardHeader>
                            <CardTitle>Recent Absences</CardTitle>
                            <CardDescription>Your history of time off requests.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {absences.map((absence) => (
                                    <div key={absence.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">{absence.typeName}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {absence.startDate} - {absence.endDate}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs px-2 py-1 rounded-full ${absence.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {absence.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                                {absences.length === 0 && <p className="text-sm text-muted-foreground">No recent absences found.</p>}
                            </div>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    )
}

export default App
