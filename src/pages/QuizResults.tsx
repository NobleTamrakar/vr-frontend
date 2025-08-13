import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainLayout from '@/layouts/MainLayout';

const QuizResults = () => {
  const navigate = useNavigate();
  // Placeholder data for quiz results
  const results = {
    remarks: [
      { question: 'What is the powerhouse of the cell?', status: 'Correct' },
      { question: 'What is Newtons first law?', status: 'Correct' },
      { question: 'What is the chemical formula for water?', status: 'Incorrect' },
      { question: 'What is the value of Pi?', status: 'Correct' },
    ]
  };

  const correctAnswers = results.remarks.filter(r => r.status === 'Correct').length;
  const totalQuestions = results.remarks.length;
  const score = Math.round((correctAnswers / totalQuestions) * 100);

  const lastQuizScore = 65; // Placeholder for previous quiz score

  const performanceData = [
    { name: 'Last Quiz', score: lastQuizScore },
    { name: 'Current Quiz', score: score },
  ];

  const breakdownData = [
    { name: 'Performance', Correct: score, Incorrect: 100 - score }
  ];

  return (
    <MainLayout>
      <div className="container mx-auto p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Your Progress Report</CardTitle>
            <CardDescription>Your score: {score}%</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="h-64">
                <h3 className="text-xl font-semibold mb-2 text-center">Performance Trend</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="score" stroke="#8884d8" activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="h-64">
                <h3 className="text-xl font-semibold mb-2 text-center">Current Quiz Breakdown</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={breakdownData} layout="vertical" stackOffset="expand">
                    <XAxis hide type="number" />
                    <YAxis hide type="category" dataKey="name" />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Bar dataKey="Correct" fill="#22c55e" stackId="a" />
                    <Bar dataKey="Incorrect" fill="#ef4444" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Detailed Remarks</h3>
            <div className="space-y-4">
              {results.remarks.map((remark, index) => (
                <div key={index} className={`p-4 rounded-md ${remark.status === 'Correct' ? 'bg-green-100' : 'bg-red-100'}`}>
                  <p className="font-semibold">{remark.question}</p>
                  <p className={`font-bold ${remark.status === 'Correct' ? 'text-green-700' : 'text-red-700'}`}>{remark.status}</p>
                </div>
              ))}
            </div>
            <Button className="mt-6" onClick={() => navigate('/learn')}>
              Back to Learning
            </Button>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default QuizResults;
