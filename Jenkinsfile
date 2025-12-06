pipeline {
  agent any
  stages {
    stage('build') {
      steps {
        sh 'docker.build("app", "app/")'
      }
    }

    stage('test') {
      steps {
        sh 'docker.image("app").inside { sh \'npm test\' }'
      }
    }

    stage('deploy') {
      steps {
        sh '''sh \'docker stop my-app || true\' 
docker.image("app").run("-d -p 3000:3000 --name my-app")'''
      }
    }

  }
  environment {
    color = 'green'
  }
}