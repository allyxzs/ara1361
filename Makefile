.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1361 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1361 demo
grafico:
	./bin/ara1361 grafico > assets/grafico.svg
serve:
	./bin/ara1361 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1361 grafico > /tmp/ara1361-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1361-grafico-check.svg
	./bin/ara1361 demo > /dev/null
	./bin/ara1361 route exemplo/roteiro.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
