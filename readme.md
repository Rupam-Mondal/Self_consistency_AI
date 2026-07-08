# Self Consistency AI
- This is simple project on self Consistency of AI models. Where a same question will be asked to Three AI model and after that judge will analyse those three answer and reply with best answer of that quesion

## Install

```bash
git clone https://github.com/Rupam-Mondal/Self_consistency_AI

cd Self_consistency_AI

setup file .env and put API keys there

npm install

npm start
```

## API

Send post request with a question parameter at ```/chat ```

### response

```
{
    "success": true,
    "message": "Question is answered successfully",
    "data": {
        "OpenAIOutput": "DevOps is a set of practices that combines software development (Dev) and IT operations (Ops) to shorten the development lifecycle and deliver high-quality software continuously.",
        "GoogleAIOutput": "DevOps is a set of practices that integrates software development and IT operations. It aims to automate and streamline processes for faster, more reliable software delivery and deployment.",
        "GroqAIOutput": "DevOps is a set of practices that combines software development (Dev) and IT operations (Ops) to improve collaboration and efficiency. It aims to bridge the gap between development and operations teams.",
        "mainResponse": "DevOps encompasses a set of practices that merge software development and IT operations to enhance collaboration, streamline processes, and ensure rapid, high-quality software delivery. By automating workflows and improving efficiency, DevOps bridges the gap between development and operations teams, leading to more reliable deployments and shorter development lifecycles."
    }
}
```
