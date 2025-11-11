import { useState, useEffect } from 'react';
import { loanService } from '../services/loanService';
import { useToast } from '../hooks/use-toast';
import Navbar from '../components/Navbar';
import LoanTable from '../components/LoanTable';
import LoanForm from '../components/LoanForm';
import DeleteConfirmDialog from '../components/DeleteConfirmDialog';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Plus, DollarSign, FileText, Clock, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      setIsLoading(true);
      const data = await loanService.getAllLoans();
      setLoans(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: error || 'Failed to fetch loans',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedLoan(null);
    setIsFormOpen(true);
  };

  const handleEdit = (loan) => {
    setSelectedLoan(loan);
    setIsFormOpen(true);
  };

  const handleDelete = (loan) => {
    setSelectedLoan(loan);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (selectedLoan) {
        await loanService.updateLoan(selectedLoan.id, formData);
        toast({
          title: 'Success',
          description: 'Loan updated successfully',
        });
      } else {
        await loanService.createLoan(formData);
        toast({
          title: 'Success',
          description: 'Loan created successfully',
        });
      }
      setIsFormOpen(false);
      fetchLoans();
    } catch (error) {
      toast({
        title: 'Error',
        description: error || 'Operation failed',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await loanService.deleteLoan(selectedLoan.id);
      toast({
        title: 'Success',
        description: 'Loan deleted successfully',
      });
      setIsDeleteOpen(false);
      fetchLoans();
    } catch (error) {
      toast({
        title: 'Error',
        description: error || 'Failed to delete loan',
        variant: 'destructive',
      });
    }
  };

  const totalLoans = loans.length;
  const totalAmount = loans.reduce((sum, loan) => sum + loan.amount, 0);
  const approvedAmount = loans
    .filter((loan) => loan.status === 'Approved')
    .reduce((sum, loan) => sum + loan.amount, 0);
  const pendingCount = loans.filter((loan) => loan.status === 'Pending').length;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage all loan applications</p>
          </div>
          <Button onClick={handleCreate} className="gap-2 shadow-md">
            <Plus className="h-4 w-4" />
            Add New Loan
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="shadow-md hover:shadow-lg transition-shadow border-0 bg-gradient-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Loans</CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalLoans}</div>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow border-0 bg-gradient-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{formatCurrency(totalAmount)}</div>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow border-0 bg-gradient-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved Amount</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">{formatCurrency(approvedAmount)}</div>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow border-0 bg-gradient-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-warning">{pendingCount}</div>
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <LoanTable loans={loans} onEdit={handleEdit} onDelete={handleDelete} isAdmin={true} />
        )}
      </div>

      <LoanForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        loan={selectedLoan}
        isLoading={isSubmitting}
      />

      <DeleteConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        loanName={selectedLoan?.borrowerName}
      />
    </div>
  );
};

export default Dashboard;
