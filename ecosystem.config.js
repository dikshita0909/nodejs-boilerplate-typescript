module.exports = {
    apps: [
        {
            name: "app",
            script: "npm",
            automation: false,
            args: "run prod",
            env: {
                NODE_ENV: "development"
            },
            env_staging: {
                NODE_ENV: "staging"
            },
            env_production: {
                NODE_ENV: "production"
            }
        }
    ]
}
 