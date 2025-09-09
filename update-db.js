/* eslint-disable @typescript-eslint/no-require-imports */
const { execSync } = require('node:child_process');
const chalk = require('chalk');
const dotenv = require('dotenv');
const SequelizeAuto = require('sequelize-auto');
dotenv.config();

const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME } = process.env;
const modelRoot = `./src/models`;

const createDbFiles = () => {
    console.log(chalk.green('Creating database files'));
    console.log(chalk.yellow('Installing dependencies'));
    console.log(chalk.yellow('Installing database driver'));
    const installDriver = installDatabaseDriver();
    console.log(installDriver?.toString());
    if (!installDriver) {
        console.error(chalk.red('Error installing database driver'));
        return;
    }
    console.log(chalk.green('Database driver installed!'));
    console.log(chalk.yellow('Installing sequelize'));
    const install = installSequelize();
    console.log(install?.toString());
    if (!install) {
        console.error(chalk.red('Error installing sequelize'));
        return;
    }
    console.log(chalk.green('Sequelize installed!'));
    console.log(chalk.green('Dependencies installed!'));
    console.log(chalk.yellow('Creating models'));
    const models = createModels();
    console.log(models?.toString());
    if (!models) {
        console.error(chalk.red('Error creating models'));
        return;
    }
    console.log(chalk.green('Models created!'));
    console.log(chalk.green('Database files created!'));
    return null;
};

const installSequelize = () => {
    try {
        return execSync('npm i -g sequelize-auto');
    } catch (error) {
        console.error(chalk.red('Error installing sequelize'));
        console.error(error);
        return null;
    }
};

const installDatabaseDriver = () => {
    try {
        return execSync('npm i -g mysql2');
    } catch (error) {
        console.error(chalk.red('Error installing database driver'));
        console.error(error);
        return null;
    }
};

const createModels = () => {
    try {
        const auto = new SequelizeAuto(DB_NAME, DB_USER, DB_PASS, {
            host: DB_HOST,
            dialect: 'mysql',
            directory: modelRoot,
            port: DB_PORT,
            lang: 'ts',
            useDefine: true,
            additional: {
                //Renombrar los timestamps para tablas existentes
                /*timestamps: {
                    createdAt: 'created_at',
                    updatedAt: 'updated_at',
                },*/
                //Deshabilitar timestamps
                //timestamps: false
            },
        });
        auto.run();
    } catch (error) {
        console.error(chalk.red('Error creating models'));
        console.error(error);
        return null;
    }
};

createDbFiles();
