import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MainLayout from '@/layouts/MainLayout';

const VideoLesson = () => {
  const { subjectId, topicId } = useParams();
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="container mx-auto p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Video Lesson</CardTitle>
            <CardDescription>Topic: {topicId} in {subjectId}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
              <p className="text-muted-foreground">Video player will be here.</p>
            </div>
          </CardContent>
        </Card>
        <div className="fixed bottom-8 right-8">
          <Button
            size="lg"
            onClick={() => {
              if (subjectId && topicId) {
                navigate(`/learn/${subjectId}/${topicId}/quiz`);
              } else {
                navigate('/learn');
              }
            }}
          >
            Next Step
          </Button>
        </div>
      </div>
    </MainLayout>
  );
};

export default VideoLesson;
