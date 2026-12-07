/*
  Execute este script no SQL Server Management Studio (SSMS).
  Ele cria o banco AcademiaDB, a tabela Alunos e um login para o programa.
  Se alterar a senha aqui, altere também DB_PASSWORD no arquivo .env.
*/

USE master;
GO

IF DB_ID('AcademiaDB') IS NULL
    CREATE DATABASE AcademiaDB;
GO

IF NOT EXISTS (SELECT name FROM sys.sql_logins WHERE name = 'academia_user')
BEGIN
    CREATE LOGIN academia_user
    WITH PASSWORD = 'TroqueEstaSenha123!',
         CHECK_POLICY = OFF;
END
GO

USE AcademiaDB;
GO

IF NOT EXISTS (SELECT * FROM sys.database_principals WHERE name = 'academia_user')
BEGIN
    CREATE USER academia_user FOR LOGIN academia_user;
END
GO

IF OBJECT_ID('dbo.Alunos', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Alunos (
        Id INT IDENTITY(1,1) PRIMARY KEY,
        Nome NVARCHAR(150) NULL,
        Idade INT NULL,
        Peso FLOAT NULL,
        Altura FLOAT NULL,
        Objetivo NVARCHAR(200) NULL,
        DataCadastro DATETIME2 NOT NULL DEFAULT SYSDATETIME()
    );
END
GO

GRANT SELECT, INSERT ON dbo.Alunos TO academia_user;
GO
