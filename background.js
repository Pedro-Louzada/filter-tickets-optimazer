// Map: attendant email (raw, as stored in localStorage ajs_user_id) → Blip API access key
const ATTENDANT_KEY_MAP = new Map([
  [
    "alana.moreira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "amanda.costa@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "ana.breyner@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "ana.carolina@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "ana.santana@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "ana.santos@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "carla.loureiro@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "celine.souza@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "darlan.goncalves@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "davi.rosa@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "dialis.pereira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "elaine.oliveira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "erick.ribeiro@primeresults.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "felipe.andrade@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "gabriel.aguiar@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "gabriela.souza@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "gabrielle.gomes@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "giovanna.silva@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "gladson.damasio@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "harrisson.martins@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "heloisa.maia@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "hugler.otoni@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "isabel.dias@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "isabela.mackenzie@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "isabele.silva@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "jessica.bruna@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "jessica.Lorrayne@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "jessica.oliveira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "joao.bambirra@primeresults.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "joao.terra@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "jordania.fonseca@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "julia.mota@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "julia.teixeira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "kaike.paula@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "larissa.silva@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "laura.fialho@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "lucas.moreira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "luiza.rocha@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "marcus.val@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "maria.dejesus@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "maria.nascimento@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "maria.souza@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "mariana.souza@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "marlon.felipe@primeresults.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "mayra.santos@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "Miguel.santos@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "milena.porto@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "mirian.santos@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "mirley.sousa@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "nataly.nascimento@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "rafael.ferreira@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "raphael.silva@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "renato.santos@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "rian.azevedo@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "rosana.freitas@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "samuel.braga@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "sheren.soares@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "sofia.andrade@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "sofia.santos@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "taina.silva@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "thiago.ribeiro@tatoassist.com.br",
    "Key cHJkcmFzdHJlYWRvcmVzdHJhbnNib3JkbzpCZjNJeTF3Q1pjVXEwaG1VWHdIVA==",
  ], // Atendente "Rastreadores"
  [
    "adriana.belo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "alan.ribeiro@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "alana.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "alessandro.oliveira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "alexandre.fuly@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "aline.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "alyce.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "amabile.henrique@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.azevedo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.carvalho@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.farias@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.fonseca@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.garcia@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.garica@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.gomes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.guilherme@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "Ana.santana@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.vitoria@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "anacarolina.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "andre.muniz@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "andreina.marcelino@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "andreza.augusta@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "antonio.santana@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "antonio.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ariane.alves@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ariel.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "artur.oliveira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "barbara.godinho@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "barbara.reis@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "beatriz.goncalves@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "breenda.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "brenda.galdino@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "bruna.aires@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "bruno.ferreira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "bruno.penido@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "camila.amandula@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "camila.quintao@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "camilla.ribeiro@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "carlos.nazareth@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "caroline.clarett@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "christian.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "clarice.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "corintho.martins@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "daniele.uchoa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "davidson.fagundes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "debora.bianchini@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "decarlo.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "douglasdantasrodrigues@gmail.com",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "eduardo.maciel@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "eduardo.pires@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "elaine.cavalcante@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "emanuele.paixao@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "emiliane.miranda@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "erick.ribeiro@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "erick.viana@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "estefani.guedes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "euber.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "evandro.soares@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "evento.abertura.uberlandia@cartruckbrasil.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ewerton.aguiar@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "fabiana.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "fabio.henrique@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "felipe.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "fernanda.figueiredo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "fernanda.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "fernanda.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "fernanda.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "filipe.coelho@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "filipe.lima@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "franciele.ramos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabriel.lima@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabriel.oliveira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabriel.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabriel.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabriela.souza@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabrielle.gomes@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gabrielle.vieira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "geusilane.barbosa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "geysa.damasceno@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "giovanna.silva@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "gislene.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "guilherme.queiroz@cartruckbrasil.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "guilherme.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "guilherme.simoes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "helen.lutecia@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "hevilyn.oliveira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "hugler.otoni@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "igor.almeida@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "isabel.dias@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "isabella.sousa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "isac.carneiro@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "italo.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ivania.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "izabela.cristina@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "izabela.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "izamara.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "jady.colombo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "janaina.gomes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "jessica.carmo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "jessica.marcatti@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "joao.bambirra@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "joao.ferreira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "joao.rocha@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "joao.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "jordane.esau@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "josiane.rodrigues@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "joyce.pereira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "juliana.freitas@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "kamila.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "kanielly.costa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "karem.sato@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "karina.cardoso@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "karina.dias@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "karina.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "karine.rocha@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "Kellen.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ketlyn.rodrigues@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "lainara.brito@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "lais.braga@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "larissa.nonato@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "larissa.vieira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "leiziane.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "leonardo.medeiros@digitalbot.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "lidiane.brasileiro@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "liliane.candido@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "liliane.cunha@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "lohan.guidi@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "luciana.assuncao@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "luciene.deus@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "lucimara.correa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ludmila.soares@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "luiza.braga@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "maicon.carvalho@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marcos.pires@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marcos.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marcus.bazilio@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marden.dias@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "maria.eduarda@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "maria.nonato@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "maria.sacramento@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "maria.vendramini@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "mariana.gomes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marillis.lopes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marlon.felipe@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "marlon.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "matheus.machado@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "matheus.paula@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "matheusalves.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "michelline.rodrigues@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "miguel.santos@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "mike.miranda@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "milena.dias@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "miria.gomes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "mirian.santos@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "monica.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "monique.navarro@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "natalia.leao@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "natalia.rocha@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "natalia.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "natasha.rocha@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "nathaly.moreira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "nayara.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "paloma.mendes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "paloma.rodrigues@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "patrick.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "pedro.azevedo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "pedro.henrique@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "pedro.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "phillipe.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "poliana.costa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "rafaela.almeida@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "raphael.silva@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "rayan.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "rayanne.costa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "raylla.oliveira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "rayssa.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "rebeca.ferreira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "regulagem@cartruckbrasil.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "renato.santos@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "richard.fernandes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "roger.veiga@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "rony.junior@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "sabrina.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "samuel.mendes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "sane.duarte@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "silvini.jardim@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "sirlene.jorge@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "skarlity.oliveira@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "sofia.santos@tatoassist.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "stephanie.lima@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "stephanny.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "taiza.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "thais.chaves@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "thais.cunha@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "thais.goncalves@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "thais.nascimento@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "thayana.rodrigues@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "thiago.rozado@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "tiago.nascimento@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "valmiranda.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "vanessa.duarte@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "veronica.costa@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "veronica.moura@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "vinicius.brito@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "vitor.leal@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "vitor.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "vitoria.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "washington.santos@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "welington.lopes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "weverson.silva@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "yasmin.lopes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXN0cmFuc2JvcmRvOmNlWklpeVgwZHpheHlPTzZCM2Zz",
  ], // Atendente "Associações"
  [
    "ana.azevedo@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "carolina.peretta@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "elaine.cavalcante@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "erick.ribeiro@primeresults.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "ewerton.aguiar@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "fernanda.souza@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "haianar.farias@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "janaina.gomes@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "karem.sato@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "veronica.moura@universoagv.com.br",
    "Key cHJkYXNzb2NpYWNvZXNudWNsZW9zcHRyYW5zYjoxTmFpTjlHdXJWWnNCNGVJZ3NrTg==",
  ], // Atendente "Núcleo SP"
  [
    "pedro.louzada@digitalbot.com.br",
    "Key dHJhbnNib3Jkb2Jhc2Vlc3RydXR1cmFkbzpZOGdzdlNPU1FjYTMwZkZMYTBnbQ==",
  ], // Atendete "Teste"
  // 'other.attendant@digitalbot.com.br': 'Key <access_key>',
]);

class OnMessageModule {
  #baseUrl = "";
  #accessKey = "";

  async execute(msg, sendResponse) {
    try {
      let data;

      const { type, params } = msg;
      const { apcUser, attendantEmail } = params ?? {};

      if (apcUser) {
        this.#baseUrl = `https://${apcUser}.http.msging.net`;
      }

      if (attendantEmail) {
        const cleanEmail = attendantEmail.replace(/^"+|"+$/g, "");
        const key = ATTENDANT_KEY_MAP.get(cleanEmail);

        if (key) {
          this.#accessKey = key;
        } else {
          console.warn(
            `Nenhuma chave de acesso encontrada para o atendente: ${cleanEmail}`,
          );

          sendResponse(null);
        }
      }

      switch (type) {
        case "fetchTicketsByAgent":
          data = await this.getTicketByAttendantEmail(params);
          break;

        case "fetchContactsHistory":
          data = await this.fetchContactsHistory(params);
          break;

        case "fetchClosedTicketHistoryByAgent":
          data = await this.manageAtendimentHistory(params);
          break;

        default:
          // Retorna null para tipos desconhecidos para evitar que o content script
          // receba `undefined`, o que não é serializável e pode causar erros de callback.
          data = null;
          break;
      }

      sendResponse(data);
    } catch (error) {
      console.error("Erro no execute:", error);

      sendResponse(null);
    }
  }

  async getTicketByAttendantEmail({ attendantEmail }) {
    const body = {
      id: crypto.randomUUID(),
      to: "postmaster@desk.msging.net",
      method: "get",
      uri: "/tickets?$filter=status%20eq%20'open'",
    };

    try {
      const response = await fetch(`${this.#baseUrl}/commands`, {
        method: "POST",
        body: JSON.stringify(body),
        headers: this.#generateHeaders(),
      });

      if (response.status !== 200) {
        const errorText = await response.text();

        console.error({
          message: `Falha ao buscar tickets abertos.`,
          status: response.status,
          reason: errorText,
        });

        return null;
      }

      const { resource } = await response.json();

      const { total, items } = resource;

      if (!total) {
        console.warn({
          message: `Nenhum ticket aberto encontrado.`,
          status: response.status,
        });

        return null;
      }

      const attendantTicketReport = items
        .filter(
          ({ agentIdentity }) =>
            agentIdentity === this.#normalizeAgentEmail(attendantEmail),
        )
        .map(({ id, sequentialId, statusDate }) => {
          return {
            id,
            sequentialId,
            statusDate,
          };
        });

      return attendantTicketReport.length ? attendantTicketReport : null;
    } catch (error) {
      console.error({
        message: error.message,
      });

      return null;
    }
  }

  async fetchContactsHistory({ activeTickets }) {
    if (!activeTickets.length) {
      console.warn("Tickets não encontrados para buscar histórico.");

      return null;
    }

    const fullHistory = [];

    for (const ticket of activeTickets) {
      const id = ticket.id;
      const sequentialId = ticket.sequentialId;
      // Preservamos o statusDate vindo dos tickets para que o content script
      // possa comparar datas e detectar tickets "sujos" (com novas mensagens).
      const statusDate = ticket.statusDate;

      const customerName = ticket.customerName || "Name not found";

      fullHistory.push({
        id,
        sequentialId,
        statusDate,
        customerName,
        log: [],
      });

      if (!id) continue;

      const body = {
        id: crypto.randomUUID(),
        to: "postmaster@desk.msging.net",
        method: "get",
        uri: `/tickets/${id}/messages?getFromOwnerIfTunnel=true`,
      };

      try {
        const response = await fetch(`${this.#baseUrl}/commands`, {
          method: "POST",
          body: JSON.stringify(body),
          headers: this.#generateHeaders(),
        });

        if (response.status !== 200) {
          const errorText = await response.text();

          console.error({
            message: `Falha ao buscar histórico do ticket '${sequentialId}'.`,
            status: response.status,
            reason: errorText,
          });

          continue;
        }

        const { resource } = await response.json();

        const { total, items } = resource;

        if (!total) {
          console.warn({
            message: `Nenhum histórico vinculado ao ticket '${sequentialId}'.`,
            status: response.status,
          });

          continue;
        }

        const filterContentByTicket = items
          .filter(
            (item) =>
              item.type === "text/plain" && !item.metadata?.["#stateName"],
          )
          .map(({ content, metadata }) => {
            const origin = metadata?.["#messageEmitter"]
              ? "Atendente"
              : "Usuário";

            return {
              origin,
              content,
            };
          });

        fullHistory[fullHistory.length - 1]["log"].push(
          ...filterContentByTicket,
        );
      } catch (error) {
        console.error({
          message: error.message,
        });

        continue;
      }
    }

    return fullHistory.length ? fullHistory : null;
  }

  async manageAtendimentHistory({ attendantEmail }) {
    const LIMIT_TAKE = 300;
    let allMetadata = [];
    let skip = 0;

    const firstResult = await this.fetchFilteredClosedTicket({
      attendantEmail,
      skip,
    });

    if (!firstResult) return null;

    const { items: firstItems, total } = firstResult;

    allMetadata.push(...firstItems);

    if (total > LIMIT_TAKE) {
      const loopCount = Math.ceil(total / LIMIT_TAKE);

      for (let i = 1; i < loopCount; i++) {
        skip += LIMIT_TAKE;

        const result = await this.fetchFilteredClosedTicket({
          attendantEmail,
          skip,
        });

        if (result?.items?.length) allMetadata.push(...result.items);
      }
    }

    if (!allMetadata.length) return null;

    allMetadata = await this.manageContactNameSearch({ tickets: allMetadata });

    const historyWithMessages = await this.fetchContactsHistory({
      activeTickets: allMetadata,
    });

    if (!historyWithMessages) return null;

    return historyWithMessages.map((ticket) => {
      const meta = allMetadata.find((m) => m.id === ticket.id);
      return {
        ...ticket,
        storageDate: meta?.storageDate,
        customerName: meta?.customerName,
      };
    });
  }

  async manageContactNameSearch({ tickets }) {
    for (let i = 0; i < tickets.length; i++) {
      const identity = tickets[i].customerIdentity;

      const { name } = await this.getContactName({ identity });

      if (name) tickets[i]["customerName"] = name;
    }

    return tickets;
  }

  async getContactName({ identity }) {
    const body = {
      id: crypto.randomUUID(),
      to: "postmaster@crm.msging.net",
      method: "get",
      uri: `/contacts/${identity}`,
    };

    try {
      const response = await fetch(`${this.#baseUrl}/commands`, {
        method: "POST",
        body: JSON.stringify(body),
        headers: this.#generateHeaders(),
      });

      if (response.status !== 200) {
        const errorText = await response.text();

        console.error({
          message: `Falha ao buscar contato pelo identificador.`,
          status: response.status,
          reason: errorText,
        });

        return null;
      }

      const { resource } = await response.json();

      const { name } = resource;

      if (!name) {
        console.warn({
          message: `Nome não encontrado pelo identificador "${identity}".`,
          status: response.status,
        });

        return null;
      }

      return { name };
    } catch (error) {
      console.error({
        message: error.message,
      });

      return null;
    }
  }

  async fetchFilteredClosedTicket({ attendantEmail, skip }) {
    const ninety_days_in_ms = 1000 * 60 * 60 * 24 * 90;

    const ninety_days_ago = new Date(Date.now() - ninety_days_in_ms);

    const year = ninety_days_ago.getFullYear();
    const month = String(ninety_days_ago.getMonth() + 1).padStart(2, "0");
    const day = String(ninety_days_ago.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;

    const body = {
      id: crypto.randomUUID(),
      to: "postmaster@desk.msging.net",
      method: "get",
      uri: `/tickets/history/metadata?$filter=storageDate%20ge%20datetimeoffset%27${formattedDate}T00%3A00%3A00.000Z%27&$skip=${skip}&$take=300`,
    };

    try {
      const response = await fetch(`${this.#baseUrl}/commands`, {
        method: "POST",
        body: JSON.stringify(body),
        headers: this.#generateHeaders(),
      });

      if (response.status !== 200) {
        const errorText = await response.text();

        console.error({
          message: `Falha ao buscar histórico de atendimentos.`,
          status: response.status,
          reason: errorText,
        });

        return null;
      }

      const { resource } = await response.json();

      const { total, items } = resource;

      if (!total) {
        console.warn({
          message: `Nenhum histórico de atendimentos encontrado.`,
          status: response.status,
        });

        return null;
      }

      const filterContentByTicket = items.filter(
        ({ agentIdentity }) =>
          agentIdentity === this.#normalizeAgentEmail(attendantEmail),
      );

      return { items: filterContentByTicket, total };
    } catch (error) {
      console.error({
        message: error.message,
      });

      return null;
    }
  }

  #generateHeaders() {
    return {
      // Usamos a chave diretamente sem template literal desnecessário.
      Authorization: this.#accessKey,
      "Content-type": "application/json",
    };
  }

  #normalizeAgentEmail(email) {
    return email
      .replace(/^"+|"+$/g, "")
      .replace("@", "%40")
      .concat("@blip.ai");
  }
}

const onMessageService = new OnMessageModule();

chrome.runtime.onMessage.addListener((msg, _, sendResponse) => {
  onMessageService.execute(msg, sendResponse);

  // Retornar `true` é obrigatório para manter o canal aberto para respostas assíncronas.
  return true;
});
